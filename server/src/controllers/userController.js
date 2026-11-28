const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    return res.status(200).json(
      new ApiResponse(200, user, 'Profile retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, gender, dateOfBirth, profileImage, mobile } = req.body;
    const userId = req.user._id;

    const updates = {};
    if (name && name.trim()) updates.name = name.trim();
    if (gender && ['MALE', 'FEMALE', 'OTHER'].includes(gender)) updates.gender = gender;
    if (dateOfBirth) updates.dateOfBirth = new Date(dateOfBirth);
    if (profileImage !== undefined) updates.profileImage = profileImage;
    if (mobile && mobile.trim()) {
      // Check if mobile is already used by another user
      const existing = await User.findOne({ mobile: mobile.trim(), _id: { $ne: userId } });
      if (existing) {
        throw new ApiError(409, 'This mobile number is already linked to another account');
      }
      updates.mobile = mobile.trim();
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    return res.status(200).json(
      new ApiResponse(200, updatedUser, 'Profile updated successfully')
    );
  } catch (error) {
    next(error);
  }
};
