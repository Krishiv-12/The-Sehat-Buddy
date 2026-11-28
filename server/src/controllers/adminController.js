const ApiResponse = require('../utils/ApiResponse');

exports.testAdminAccess = async (req, res, next) => {
  try {
    return res.status(200).json(
      new ApiResponse(200, {
        adminId: req.user._id,
        role: req.user.role,
        message: 'Welcome Super Admin!',
      }, 'Admin access verified successfully')
    );
  } catch (error) {
    next(error);
  }
};
