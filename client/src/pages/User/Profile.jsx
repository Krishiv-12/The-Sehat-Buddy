import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
  CheckCircle,
  XCircle, 
  Edit3,
  Save,
  X,
  Loader2,
  FileText,
  LogOut,
  ChevronRight,
  Shield,
  Clock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services/userService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';

export default function Profile() {
  useSEO({
    title: 'My Profile | Sehat Buddy',
    description: 'Manage your personal profile, contact information, and appointments.',
  });

  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    gender: 'MALE',
    dateOfBirth: '',
    mobile: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        gender: user.gender || 'MALE',
        dateOfBirth: user.dateOfBirth ? user.dateOfBirth.slice(0, 10) : '',
        mobile: user.mobile || '',
      });
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const payload = {
        name: formData.name.trim(),
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth || undefined,
        mobile: formData.mobile.trim() || undefined,
      };

      const res = await userService.updateProfile(payload);
      const updated = res?.data || res;
      if (updated) {
        updateUser(updated);
        setSuccessMsg('Your profile has been updated successfully!');
        setIsEditing(false);
        setTimeout(() => setSuccessMsg(null), 4000);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <div className="bg-slate-50 min-h-screen py-8 pb-16">
      <Container className="max-w-[1000px] space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="hover:text-[#398f8b]">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">My Profile</span>
        </div>

        {/* Success Alert */}
        {successMsg && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium animate-in fade-in duration-300">
            <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Error Alert */}
        {errorMsg && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium animate-in fade-in duration-300">
            <XCircle className="h-5 w-5 text-red-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Profile Header Hero Card */}
        <div className="rounded-2xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)] flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            {/* Avatar */}
            <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl bg-gradient-to-br from-[#398f8b] to-[#256c68] text-white flex items-center justify-center font-bold text-3xl sm:text-4xl shadow-md border-4 border-white">
              {userInitial}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{user?.name}</h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#398f8b]/10 text-[#256c68] border border-[#398f8b]/20">
                  {user?.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Patient Account'}
                </span>
              </div>

              <p className="text-sm text-slate-500 flex items-center justify-center sm:justify-start gap-1.5">
                <Mail className="h-4 w-4 text-slate-400" />
                {user?.email}
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-xs">
                {user?.isEmailVerified ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 font-medium">
                    <CheckCircle className="h-3 w-3" /> Email Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 font-medium">
                    <Clock className="h-3 w-3" /> Email Pending
                  </span>
                )}

                {user?.isMobileVerified ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 font-medium">
                    <CheckCircle className="h-3 w-3" /> Mobile Verified
                  </span>
                ) : null}

                {user?.createdAt && (
                  <span className="text-slate-400">
                    Member since {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3 shrink-0">
            {!isEditing ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2.5 text-sm font-semibold transition-colors"
              >
                <Edit3 className="h-4 w-4 text-slate-600" />
                Edit Profile
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 text-sm font-semibold transition-colors"
              >
                <X className="h-4 w-4" />
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Info / Edit Form (2 cols) */}
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <User className="h-5 w-5 text-[#398f8b]" />
                  Personal Information
                </h2>
                <span className="text-xs text-slate-400 font-medium">
                  {isEditing ? 'Editing Mode' : 'View Only'}
                </span>
              </div>

              {!isEditing ? (
                /* Read-only view */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-400 block font-medium">Full Name</span>
                    <span className="font-semibold text-slate-800 text-base mt-0.5 block">{user?.name || 'Not provided'}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-400 block font-medium">Email Address</span>
                    <span className="font-semibold text-slate-800 text-base mt-0.5 block truncate">{user?.email || 'Not provided'}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-400 block font-medium">Mobile Number</span>
                    <span className="font-semibold text-slate-800 text-base mt-0.5 block">{user?.mobile || 'Not added'}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-400 block font-medium">Gender</span>
                    <span className="font-semibold text-slate-800 text-base mt-0.5 block capitalize">
                      {user?.gender ? user.gender.toLowerCase() : 'Not specified'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
                    <span className="text-xs text-slate-400 block font-medium">Date of Birth</span>
                    <span className="font-semibold text-slate-800 text-base mt-0.5 block">
                      {user?.dateOfBirth
                        ? new Date(user.dateOfBirth).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
                        : 'Not specified'}
                    </span>
                  </div>
                </div>
              ) : (
                /* Editable form */
                <form onSubmit={handleSave} className="space-y-4 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-[#398f8b]/30 focus:border-[#398f8b] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mobile Number</label>
                      <input
                        type="tel"
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        placeholder="+91 9876543210"
                        className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-[#398f8b]/30 focus:border-[#398f8b] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Gender</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-[#398f8b]/30 focus:border-[#398f8b] outline-none bg-white"
                      >
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Date of Birth</label>
                      <input
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                        className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-[#398f8b]/30 focus:border-[#398f8b] outline-none bg-white"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#398f8b] text-white text-sm font-semibold rounded-xl hover:bg-[#307c79] transition-colors shadow-sm disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                      Save Changes
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Sidebar Navigation & Quick Links */}
          <div className="space-y-6">
            {/* My Requests Quick Card */}
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#398f8b]" />
                Appointments & Bookings
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Check the status of your booked doctor appointments, hospital visits, lab tests, and surgery inquiries.
              </p>
              <Link
                to="/my-requests"
                className="inline-flex items-center justify-between w-full p-3 rounded-xl bg-teal-50/60 hover:bg-teal-50 border border-teal-200 text-[#256c69] font-semibold text-sm transition-colors group"
              >
                <span>View My Requests</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Admin Portal Shortcut if Super Admin */}
            {user?.role === 'SUPER_ADMIN' && (
              <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[#398f8b]" />
                  Administrator Controls
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  You have Super Admin privileges to manage doctors, hospitals, appointments, and services.
                </p>
                <Link
                  to="/admin"
                  className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-colors"
                >
                  Go to Admin Dashboard
                </Link>
              </div>
            )}

            {/* Logout Action */}
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-sm font-semibold transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
