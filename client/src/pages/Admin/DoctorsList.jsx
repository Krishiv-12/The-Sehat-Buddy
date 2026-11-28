import { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Link } from 'react-router-dom';
import { Search, Loader2, UserX, UserCheck, Plus } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

export default function AdminDoctorsList() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const data = await adminService.getAllDoctors();
      const list = Array.isArray(data) ? data : data?.data || data?.doctors || [];
      setDoctors(list);
    } catch (err) {
      setError('Failed to load doctors.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      setUpdatingId(id);
      const newStatus = !currentStatus;
      await adminService.updateDoctorStatus(id, newStatus);
      setDoctors(prev => prev.map(doc => doc._id === id ? { ...doc, isActive: newStatus } : doc));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredDoctors = doctors.filter(doc => {
    if (!debouncedSearch) return true;
    const searchLower = debouncedSearch.toLowerCase();
    const fullName = `${doc.firstName || ''} ${doc.lastName || ''} ${doc.userId?.name || ''}`.toLowerCase();
    const email = (doc.userId?.email || '').toLowerCase();
    const specs = (doc.specialities || []).map(s => s.name || '').join(' ').toLowerCase();
    return fullName.includes(searchLower) || email.includes(searchLower) || specs.includes(searchLower);
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Doctors</h1>
          <p className="text-sm text-slate-500 mt-1">View and manage doctor accounts and their active status.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name, email, or speciality..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full rounded-md border border-slate-300 py-2 pl-10 pr-3 text-sm focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b]"
            />
          </div>
          <Link
            to="/admin/doctors/create"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#398f8b] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#307c79] w-full sm:w-auto shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Doctor
          </Link>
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
                <th className="px-6 py-4 font-semibold">Doctor Info</th>
                <th className="px-6 py-4 font-semibold">Speciality</th>
                <th className="px-6 py-4 font-semibold">Experience</th>
                <th className="px-6 py-4 font-semibold">Fee</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-[#398f8b]" />
                    Loading doctors...
                  </td>
                </tr>
              ) : filteredDoctors.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    No doctors found matching your search.
                  </td>
                </tr>
              ) : (
                filteredDoctors.map(doc => (
                  <tr key={doc._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 shrink-0 rounded-full bg-slate-100 overflow-hidden">
                          {doc.profileImage ? (
                            <img src={doc.profileImage} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-slate-400 font-bold">
                              {(doc.firstName || doc.userId?.name || 'D').charAt(0)}
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">
                            {doc.firstName ? `Dr. ${doc.firstName} ${doc.lastName}` : (doc.userId?.name || 'Doctor')}
                          </div>
                          <div className="text-xs text-slate-500">{doc.userId?.email || doc.registrationNumber || 'Registered'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1 max-w-[220px]">
                        {doc.specialities && doc.specialities.length > 0 ? (
                          doc.specialities.map(s => (
                            <span key={s._id || s.name} className="inline-flex items-center rounded-md bg-[#398f8b]/10 text-[#256c69] px-2 py-0.5 text-xs font-medium">
                              {s.name}
                            </span>
                          ))
                        ) : (
                          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                            {doc.speciality?.name || 'General'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {doc.experience ?? doc.experienceYears ?? 0} Years
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      ₹{doc.consultationFee}
                    </td>
                    <td className="px-6 py-4">
                      {doc.isActive ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md text-xs font-medium border border-emerald-200">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-600 bg-rose-50 px-2 py-1 rounded-md text-xs font-medium border border-rose-200">
                          Suspended
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleToggleStatus(doc._id, doc.isActive)}
                        disabled={updatingId === doc._id}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed border ${
                          doc.isActive 
                            ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border-rose-200'
                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200'
                        }`}
                      >
                        {doc.isActive ? <UserX className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
                        {doc.isActive ? 'Suspend' : 'Activate'}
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
