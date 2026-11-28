const rateLimit = require('express-rate-limit');
const ApiError = require('../utils/ApiError');

// Limit general auth requests (register, login, etc)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(new ApiError(429, 'Too many requests from this IP, please try again after 15 minutes'));
  },
});

// Stricter limit for OTP verification and generation to prevent brute force
const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(new ApiError(429, 'Too many OTP requests from this IP, please try again later'));
  },
});

module.exports = {
  authLimiter,
  otpLimiter,
};
