import { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Search, Loader2, CheckCircle, XCircle, Clock3 } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

export default function AppointmentRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // For searching/filtering
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  // Status updating state
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await adminService.getAllAppointmentRequests();
      setRequests(data.requests || []);
    } catch (err) {
      setError('Failed to load requests.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      setUpdatingId(id);
      await adminService.updateAppointmentStatus(id, status);
      // Update local state
      setRequests(prev => prev.map(req => req._id === id ? { ...req, status } : req));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const getEntityName = (req) => {
    if (req.requestType === 'DOCTOR' && req.doctorId) return `Dr. ${req.doctorId.userId?.name || 'Doctor'}`;
    if (req.requestType === 'HOSPITAL' && req.hospitalId) return req.hospitalId.name;
    if (req.requestType === 'LAB_TEST' && req.labTestId) return req.labTestId.name;
    if (req.requestType === 'SURGERY' && req.surgeryId) return req.surgeryId.name;
    if (req.requestType === 'CARE_SERVICE' && req.careServiceId) return req.careServiceId.name;
    return 'Unknown Entity';
  };

  // Basic client-side filtering since backend might not have complex search configured for admin yet
  const filteredRequests = requests.filter(req => {
    if (!debouncedSearch) return true;
    const searchLower = debouncedSearch.toLowerCase();
    const entityName = getEntityName(req).toLowerCase();
    const userName = (req.userId?.name || '').toLowerCase();
    const userEmail = (req.userId?.email || '').toLowerCase();
    return entityName.includes(searchLower) || userName.includes(searchLower) || userEmail.includes(searchLower);
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Appointment Requests</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and update user appointment bookings.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search users or entities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full rounded-md border border-slate-300 py-2 pl-10 pr-3 text-sm focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b]"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4 border border-red-100">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Entity</th>
                <th className="px-6 py-4 font-semibold">Pref. Date/Time</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-[#398f8b]" />
                    Loading requests...
                  </td>
                </tr>
              ) : filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    No requests found matching your search.
                  </td>
                </tr>
              ) : (
                filteredRequests.map(req => (
                  <tr key={req._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{req.userId?.name || 'N/A'}</div>
                      <div className="text-xs text-slate-500">{req.userId?.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                        {req.requestType.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-700 max-w-[200px] truncate" title={getEntityName(req)}>
                        {getEntityName(req)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {req.preferredDate ? new Date(req.preferredDate).toLocaleDateString() : '-'} 
                      {req.preferredTime ? ` ${req.preferredTime}` : ''}
                    </td>
                    <td className="px-6 py-4">
                      {req.status === 'PENDING' && (
                        <span className="inline-flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded-md text-xs font-medium border border-amber-200">
                          <Clock3 className="h-3 w-3" /> Pending
                        </span>
                      )}
                      {req.status === 'CONFIRMED' && (
                        <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md text-xs font-medium border border-emerald-200">
                          <CheckCircle className="h-3 w-3" /> Confirmed
                        </span>
                      )}
                      {req.status === 'CANCELLED' && (
                        <span className="inline-flex items-center gap-1 text-rose-600 bg-rose-50 px-2 py-1 rounded-md text-xs font-medium border border-rose-200">
                          <XCircle className="h-3 w-3" /> Cancelled
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleUpdateStatus(req._id, 'CONFIRMED')}
                        disabled={req.status === 'CONFIRMED' || updatingId === req._id}
                        className="inline-flex items-center justify-center rounded-md bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed border border-emerald-200"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(req._id, 'CANCELLED')}
                        disabled={req.status === 'CANCELLED' || updatingId === req._id}
                        className="inline-flex items-center justify-center rounded-md bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:opacity-50 disabled:cursor-not-allowed border border-rose-200"
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
