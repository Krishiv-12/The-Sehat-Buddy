import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    identifier: '',
    password: '',
  });
  const [otp, setOtp] = useState('');
  const [demoOtp, setDemoOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isEmail = (input) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const isIdentEmail = isEmail(formData.identifier);
    const payload = {
      name: formData.name,
      password: formData.password,
    };

    if (isIdentEmail) {
      payload.email = formData.identifier;
    } else {
      payload.mobile = formData.identifier;
    }

    try {
      const response = await authService.register(payload);
      if (response?.data?.demoOtp) {
        setDemoOtp(response.data.demoOtp);
      }
      setIsOtpStep(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.verifyOtp({
        identifier: formData.identifier,
        otp,
        purpose: 'LOGIN' // The backend issues JWT on LOGIN purpose OTP validation
      });
      
      if (response.success && response.data.token) {
        login(response.data.user, response.data.token);
        navigate('/'); 
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-[0_2px_12px_rgba(15,23,42,0.06)] border border-slate-100">
        <div>
          <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-slate-900">
            {isOtpStep ? 'Verify OTP' : 'Create an Account'}
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            {isOtpStep ? (
              <>We've sent a 6-digit code to <span className="font-medium text-slate-900">{formData.identifier}</span></>
            ) : (
              <>
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-[#398f8b] hover:text-[#307c79]">
                  Sign in here
                </Link>
              </>
            )}
          </p>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 p-4 border border-red-100">
            <div className="text-sm text-red-700">{error}</div>
          </div>
        )}

        {!isOtpStep ? (
          <form className="mt-8 space-y-6" onSubmit={handleRegisterSubmit}>
            <div className="space-y-4 rounded-md shadow-sm">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="block w-full appearance-none rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-[#398f8b] focus:outline-none focus:ring-[#398f8b] sm:text-sm"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="identifier" className="block text-sm font-medium text-slate-700 mb-1">
                  Email or Mobile Number
                </label>
                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  required
                  className="block w-full appearance-none rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-[#398f8b] focus:outline-none focus:ring-[#398f8b] sm:text-sm"
                  placeholder="Enter email or 10-digit mobile"
                  value={formData.identifier}
                  onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  className="block w-full appearance-none rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-[#398f8b] focus:outline-none focus:ring-[#398f8b] sm:text-sm"
                  placeholder="At least 6 characters"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative flex w-full justify-center rounded-[8px] bg-[#398f8b] px-4 py-[10px] text-[14px] font-semibold text-white transition-colors hover:bg-[#307c79] focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating account...' : 'Sign up'}
              </button>
            </div>
          </form>
        ) : (
          <form className="mt-8 space-y-6" onSubmit={handleOtpSubmit}>
            {demoOtp && (
              <div className="rounded-lg bg-teal-50 p-3.5 border border-teal-200 text-center">
                <p className="text-xs font-medium text-teal-800">
                  Demo Mode Active (No SMS/Email Gateway Connected)
                </p>
                <div className="mt-1.5 flex items-center justify-center gap-2.5">
                  <span className="text-sm text-teal-900">
                    Your OTP is: <strong className="font-mono text-base tracking-widest">{demoOtp}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setOtp(demoOtp)}
                    className="rounded-md bg-[#398f8b] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#307c79] transition-colors"
                  >
                    Auto-fill
                  </button>
                </div>
              </div>
            )}
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-slate-700 mb-1">
                6-Digit OTP
              </label>
              <input
                id="otp"
                name="otp"
                type="text"
                required
                maxLength={6}
                className="block w-full appearance-none rounded-lg border border-slate-300 px-3 py-2 text-center text-xl tracking-[0.5em] text-slate-900 placeholder-slate-400 focus:border-[#398f8b] focus:outline-none focus:ring-[#398f8b]"
                placeholder="------"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              />
            </div>
            <div>
              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="group relative flex w-full justify-center rounded-[8px] bg-[#398f8b] px-4 py-[10px] text-[14px] font-semibold text-white transition-colors hover:bg-[#307c79] focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </div>
            <div className="text-center text-sm">
              <button
                type="button"
                onClick={() => setIsOtpStep(false)}
                className="font-medium text-slate-500 hover:text-slate-700"
              >
                Back to Register
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
