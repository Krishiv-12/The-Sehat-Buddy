const User = require('../models/User');
const OtpService = require('../services/otpService');
const TokenService = require('../services/tokenService');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const jwt = require('jsonwebtoken');

exports.register = async (req, res, next) => {
  try {
    const { name, email, mobile, password } = req.body;

    // Check if user already exists
    const query = [];
    if (email) query.push({ email });
    if (mobile) query.push({ mobile });

    const existingUser = await User.findOne({ $or: query });
    if (existingUser) {
      throw new ApiError(409, 'User with this email or mobile already exists');
    }

    const user = await User.create({
      name,
      email,
      mobile,
      password,
    });

    // Generate OTP for verification
    const identifier = email || mobile;
    const otpResult = await OtpService.generateOtp(identifier, 'LOGIN');

    return res.status(201).json(
      new ApiResponse(201, { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        mobile: user.mobile,
        ...(otpResult?.isDemo ? { demoOtp: otpResult.demoOtp } : {}),
      }, 'User registered successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, mobile, password, sendOtpTo } = req.body;

    // Find user
    const query = email ? { email } : { mobile };
    const user = await User.findOne(query).select('+password');

    if (!user) {
      throw new ApiError(401, 'Invalid credentials');
    }

    if (!user.isActive) {
      throw new ApiError(401, 'Your account has been deactivated');
    }

    // Verify password
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      throw new ApiError(401, 'Invalid credentials');
    }

    // Determine OTP destination
    let identifier;
    if (sendOtpTo === 'email') {
      if (!user.email) throw new ApiError(400, 'No email registered for this account');
      identifier = user.email;
    } else if (sendOtpTo === 'mobile') {
      if (!user.mobile) throw new ApiError(400, 'No mobile registered for this account');
      identifier = user.mobile;
    } else {
      identifier = email || mobile;
    }

    const otpResult = await OtpService.generateOtp(identifier, 'LOGIN');

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          identifier,
          ...(otpResult?.isDemo ? { demoOtp: otpResult.demoOtp } : {}),
        },
        `OTP sent to your registered ${identifier.includes('@') ? 'email' : 'mobile number'}`
      )
    );
  } catch (error) {
    next(error);
  }
};

exports.verifyOtp = async (req, res, next) => {
  try {
    const { identifier, otp, purpose } = req.body;

    // Verify OTP logic
    await OtpService.verifyOtp(identifier, otp, purpose);

    // Find user
    const query = identifier.includes('@') ? { email: identifier } : { mobile: identifier };
    const user = await User.findOne(query);

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    if (purpose === 'LOGIN') {
      if (!user.isActive) {
        throw new ApiError(401, 'Your account has been deactivated');
      }

      // Mark as verified if not already
      if (identifier.includes('@') && !user.isEmailVerified) {
        user.isEmailVerified = true;
        await user.save();
      } else if (!identifier.includes('@') && !user.isMobileVerified) {
        user.isMobileVerified = true;
        await user.save();
      }

      // Generate JWT Access Token
      const token = TokenService.generateToken(user);

      return res.status(200).json(
        new ApiResponse(200, {
          token,
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile,
            role: user.role,
          }
        }, 'Login successful')
      );
    } else if (purpose === 'FORGOT_PASSWORD') {
      // Need password hash to create a one-time-use token
      const userWithPassword = await User.findById(user._id).select('+password');
      
      // Give a temporary token (valid for 15 mins) that allows password reset
      // Secret incorporates current password hash so it instantly invalidates upon reset
      const resetToken = jwt.sign(
        { id: user._id, purpose: 'PASSWORD_RESET' },
        process.env.JWT_SECRET + userWithPassword.password,
        { expiresIn: '15m' }
      );

      return res.status(200).json(
        new ApiResponse(200, { resetToken }, 'OTP verified successfully. You can now reset your password.')
      );
    }

  } catch (error) {
    next(error);
  }
};

exports.resendOtp = async (req, res, next) => {
  try {
    const { identifier, purpose } = req.body;
    
    const query = identifier.includes('@') ? { email: identifier } : { mobile: identifier };
    const user = await User.findOne(query);

    let otpResult = null;
    if (user) {
      otpResult = await OtpService.generateOtp(identifier, purpose);
    }

    // Return a generic response regardless of user existence
    return res.status(200).json(
      new ApiResponse(
        200,
        otpResult?.isDemo ? { demoOtp: otpResult.demoOtp } : null,
        'If the identifier exists, an OTP has been resent.'
      )
    );
  } catch (error) {
    next(error);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { identifier } = req.body;

    const query = identifier.includes('@') ? { email: identifier } : { mobile: identifier };
    const user = await User.findOne(query);

    // If user exists, send OTP. If not, don't leak that information.
    // However, to keep it simple and helpful, we'll return a generic message in both cases.
    if (user) {
      await OtpService.generateOtp(identifier, 'FORGOT_PASSWORD');
    }

    return res.status(200).json(
      new ApiResponse(200, null, 'If the identifier exists, an OTP has been sent for password reset.')
    );
  } catch (error) {
    next(error);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const { identifier, resetToken, newPassword } = req.body;

    const query = identifier.includes('@') ? { email: identifier } : { mobile: identifier };
    const user = await User.findOne(query).select('+password');

    if (!user) {
      throw new ApiError(400, 'Invalid request parameters');
    }

    // Verify temporary one-time-use reset token
    let decoded;
    try {
      decoded = jwt.verify(resetToken, process.env.JWT_SECRET + user.password);
    } catch (err) {
      throw new ApiError(401, 'Invalid or expired reset token');
    }

    if (decoded.purpose !== 'PASSWORD_RESET' || user._id.toString() !== decoded.id) {
      throw new ApiError(400, 'Invalid token purpose or parameters');
    }

    // Set new password (the pre-save hook will hash it)
    user.password = newPassword;
    await user.save();

    return res.status(200).json(
      new ApiResponse(200, null, 'Password reset successful')
    );
  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res, next) => {
  try {
    // req.user is populated by authMiddleware
    return res.status(200).json(
      new ApiResponse(200, {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        mobile: req.user.mobile,
        role: req.user.role,
        isEmailVerified: req.user.isEmailVerified,
        isMobileVerified: req.user.isMobileVerified,
        profileImage: req.user.profileImage,
        gender: req.user.gender,
        dateOfBirth: req.user.dateOfBirth,
        createdAt: req.user.createdAt,
      }, 'User profile retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};
