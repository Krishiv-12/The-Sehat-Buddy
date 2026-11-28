const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');

const requireAuth = async (req, res, next) => {
  try {
    let token;
    
    // Check if Authorization header has Bearer token
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new ApiError(401, 'Not authorized, no token provided');
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user from DB (excluding password)
    const currentUser = await User.findById(decoded.id);

    if (!currentUser) {
      throw new ApiError(401, 'The user belonging to this token no longer exists.');
    }

    if (!currentUser.isActive) {
      throw new ApiError(401, 'This user account has been deactivated.');
    }

    // Attach user to request object
    req.user = currentUser;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      next(new ApiError(401, 'Token expired. Please log in again.'));
    } else if (error.name === 'JsonWebTokenError') {
      next(new ApiError(401, 'Invalid token. Please log in again.'));
    } else {
      next(error);
    }
  }
};

module.exports = requireAuth;
