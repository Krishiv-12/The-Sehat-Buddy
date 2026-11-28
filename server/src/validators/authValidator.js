const { z } = require('zod');

// Helper for exact one of email/mobile
const exactOneOf = (data) => {
  const hasEmail = !!data.email;
  const hasMobile = !!data.mobile;
  return (hasEmail && !hasMobile) || (!hasEmail && hasMobile);
};

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long').trim(),
  email: z.string().email('Invalid email address').trim().toLowerCase().optional(),
  mobile: z.string().regex(/^\d{10}$/, 'Mobile number must be 10 digits').trim().optional(),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
}).refine(exactOneOf, {
  message: 'Please provide exactly one of email or mobile, not both or neither',
  path: ['email'],
});

const loginSchema = z.object({
  email: z.string().email('Invalid email address').trim().toLowerCase().optional(),
  mobile: z.string().regex(/^\d{10}$/, 'Mobile number must be 10 digits').trim().optional(),
  password: z.string().min(1, 'Password is required'),
  sendOtpTo: z.enum(['email', 'mobile']).optional(),
}).refine(exactOneOf, {
  message: 'Please provide exactly one of email or mobile',
  path: ['email'],
});

const verifyOtpSchema = z.object({
  identifier: z.string().min(1, 'Identifier (email/mobile) is required').trim().toLowerCase(),
  otp: z.string().regex(/^\d{6}$/, 'OTP must be 6 digits'),
  purpose: z.enum(['LOGIN', 'FORGOT_PASSWORD'], {
    errorMap: () => ({ message: "Purpose must be either 'LOGIN' or 'FORGOT_PASSWORD'" })
  })
});

const resendOtpSchema = z.object({
  identifier: z.string().min(1, 'Identifier (email/mobile) is required').trim().toLowerCase(),
  purpose: z.enum(['LOGIN', 'FORGOT_PASSWORD'], {
    errorMap: () => ({ message: "Purpose must be either 'LOGIN' or 'FORGOT_PASSWORD'" })
  })
});

const forgotPasswordSchema = z.object({
  identifier: z.string().min(1, 'Identifier (email/mobile) is required').trim().toLowerCase(),
});

const resetPasswordSchema = z.object({
  identifier: z.string().min(1, 'Identifier (email/mobile) is required').trim().toLowerCase(),
  newPassword: z.string().min(6, 'Password must be at least 6 characters long'),
  resetToken: z.string().min(1, 'Reset token is required'),
});

module.exports = {
  registerSchema,
  loginSchema,
  verifyOtpSchema,
  resendOtpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
};
