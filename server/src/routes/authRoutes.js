const express = require('express');
const authController = require('../controllers/authController');
const validateRequest = require('../middleware/validateRequest');
const { authLimiter, otpLimiter } = require('../middleware/rateLimiter');
const authValidator = require('../validators/authValidator');
const requireAuth = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post(
  '/register',
  authLimiter,
  validateRequest(authValidator.registerSchema),
  authController.register
);

router.post(
  '/login',
  authLimiter,
  validateRequest(authValidator.loginSchema),
  authController.login
);

router.post(
  '/verify-otp',
  otpLimiter,
  validateRequest(authValidator.verifyOtpSchema),
  authController.verifyOtp
);

router.post(
  '/resend-otp',
  otpLimiter,
  validateRequest(authValidator.resendOtpSchema),
  authController.resendOtp
);

router.post(
  '/forgot-password',
  authLimiter,
  validateRequest(authValidator.forgotPasswordSchema),
  authController.forgotPassword
);

router.post(
  '/reset-password',
  authLimiter,
  validateRequest(authValidator.resetPasswordSchema),
  authController.resetPassword
);

// Protected routes
router.get('/me', requireAuth, authController.getMe);

module.exports = router;
