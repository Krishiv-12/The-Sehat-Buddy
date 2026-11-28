import { api } from '../lib/api';

export const authService = {
  login: async (credentials) => {
    // credentials: { email: string, mobile: string, password: string, sendOtpTo?: string }
    const response = await api.post('/auth/login', credentials);
    return response;
  },

  register: async (userData) => {
    // userData: { name, email, mobile, password }
    const response = await api.post('/auth/register', userData);
    return response;
  },

  verifyOtp: async (data) => {
    // data: { identifier, otp, purpose: 'LOGIN' | 'FORGOT_PASSWORD' }
    const response = await api.post('/auth/verify-otp', data);
    return response;
  },

  resendOtp: async (data) => {
    // data: { identifier, purpose }
    const response = await api.post('/auth/resend-otp', data);
    return response;
  }
};
