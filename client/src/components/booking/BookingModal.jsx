import { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, Loader2, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { userService } from '../../services/userService';

export default function BookingModal({ isOpen, onClose, requestType, entityId, entityName }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const payload = {
        requestType,
        preferredDate: date || undefined,
        preferredTime: time || undefined,
        notes: notes || undefined
      };

      if (requestType === 'DOCTOR') payload.doctorId = entityId;
      if (requestType === 'HOSPITAL') payload.hospitalId = entityId;
      if (requestType === 'LAB_TEST') payload.labTestId = entityId;
      if (requestType === 'SURGERY') payload.surgeryId = entityId;
      if (requestType === 'CARE_SERVICE') payload.careServiceId = entityId;

      await userService.createAppointmentRequest(payload);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setSuccess(false);
    setDate('');
    setTime('');
    setNotes('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Request Appointment</h2>
          <button 
            onClick={resetAndClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {!user ? (
            <div className="text-center py-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Login Required</h3>
              <p className="text-slate-600 mb-6">You need to be logged in to book an appointment for <strong>{entityName}</strong>.</p>
              <button
                onClick={() => navigate('/login')}
                className="w-full flex items-center justify-center rounded-[8px] bg-[#398f8b] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#307c79]"
              >
                Go to Login
              </button>
            </div>
          ) : success ? (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mb-4">
                <CheckCircle className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Request Received!</h3>
              <p className="text-sm text-slate-600 mb-6 max-w-xs mx-auto">
                Your appointment request for <strong>{entityName}</strong> has been successfully submitted. Our team will contact you shortly.
              </p>
              <button
                onClick={resetAndClose}
                className="w-full flex items-center justify-center rounded-[8px] bg-[#398f8b] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#307c79]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="mb-6">
                <p className="text-sm text-slate-600">
                  You are requesting an appointment for <strong className="text-slate-900">{entityName}</strong>.
                </p>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-100">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Preferred Date (Optional)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CalendarIcon className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="block w-full rounded-md border border-slate-300 py-2.5 pl-10 pr-3 text-sm focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Preferred Time (Optional)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Clock className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="block w-full rounded-md border border-slate-300 py-2.5 pl-10 pr-3 text-sm focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Additional Notes (Optional)
                </label>
                <textarea
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific symptoms or questions?"
                  className="block w-full rounded-md border border-slate-300 py-2.5 px-3 text-sm focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b] resize-none"
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 rounded-[8px] bg-[#398f8b] px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition-all hover:bg-[#307c79] focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
