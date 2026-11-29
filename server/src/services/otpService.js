const bcrypt = require('bcrypt');
const crypto = require('crypto');
const Otp = require('../models/Otp');
const ApiError = require('../utils/ApiError');

// In a real app, this would use Twilio, AWS SNS, SendGrid, etc.
const sendOtpToUser = async (identifier, otp) => {
  // Mock SMS/Email service (hide in production)
  if (process.env.NODE_ENV !== 'production') {
    console.log(`\n=========================================`);
    console.log(`MOCK OTP SERVICE`);
    console.log(`Sending OTP to: ${identifier}`);
    console.log(`Your OTP is: ${otp}`);
    console.log(`=========================================\n`);
  }
};

class OtpService {
  static async generateOtp(identifier, purpose) {
    // Generate a secure 6-digit numeric OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Invalidate any existing active OTP for this identifier & purpose
    await Otp.deleteMany({ identifier, purpose });

    // Hash the OTP before saving to database
    const salt = await bcrypt.genSalt(10);
    const otpHash = await bcrypt.hash(otp, salt);

    // Calculate expiry (default 5 mins)
    const expiresInMins = parseInt(process.env.OTP_EXPIRES_IN || 5);
    const expiresAt = new Date(Date.now() + expiresInMins * 60 * 1000);

    await Otp.create({
      identifier,
      otpHash,
      purpose,
      expiresAt,
    });

    // Send it to the user (async, non-blocking)
    sendOtpToUser(identifier, otp).catch(console.error);

    // When DEMO_OTP_MODE is not explicitly disabled, return demoOtp so deployed demo/testing works without SMS/Email gateway
    const isDemo = process.env.DEMO_OTP_MODE !== 'false';
    return {
      sent: true,
      isDemo,
      ...(isDemo ? { demoOtp: otp } : {}),
    };
  }

  static async verifyOtp(identifier, otp, purpose) {
    const otpRecord = await Otp.findOne({ identifier, purpose });

    if (!otpRecord) {
      throw new ApiError(400, 'Invalid or expired OTP');
    }

    if (otpRecord.attempts >= 3) {
      // Security: Limit max attempts per OTP to 3
      await Otp.deleteOne({ _id: otpRecord._id });
      throw new ApiError(400, 'Too many failed attempts. Please request a new OTP.');
    }

    // Compare with hash
    const isValid = await bcrypt.compare(otp.toString(), otpRecord.otpHash);

    if (!isValid) {
      otpRecord.attempts += 1;
      await otpRecord.save();
      throw new ApiError(400, 'Invalid OTP');
    }

    // OTP is valid - consume it so it can't be used again
    await Otp.deleteOne({ _id: otpRecord._id });

    return true;
  }
}

module.exports = OtpService;
