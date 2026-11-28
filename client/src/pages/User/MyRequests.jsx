import { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  XCircle,
  FileText,
  CheckCircle,
  Clock3,
  Building2,
  Stethoscope,
  FlaskConical,
  Syringe,
  HeartPulse,
  User,
  Phone,
  MessageSquare,
  AlertCircle,
  ChevronRight,
  Filter
} from 'lucide-react';
import { userService } from '../../services/userService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';
import { Link } from 'react-router-dom';

export default function MyRequests() {
  useSEO({
    title: 'My Appointment Requests | Sehat Buddy',
    description: 'Track and manage your requested doctor, hospital, lab test, and surgery appointments.',
  });

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('ALL');
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getMyRequests();
      const list = Array.isArray(data) ? data : data?.requests || data?.data || [];
      setRequests(list);
    } catch (err) {
      setError('Failed to load your appointment requests. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment request?')) return;

    try {
      setCancellingId(id);
      await userService.cancelRequest(id);
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel request');
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 border border-amber-200">
            <Clock3 className="h-3.5 w-3.5" />
            Pending Review
          </span>
        );
      case 'CONFIRMED':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
            <CheckCircle className="h-3.5 w-3.5" />
            Confirmed
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 border border-rose-200">
            <XCircle className="h-3.5 w-3.5" />
            Cancelled
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
            <CheckCircle className="h-3.5 w-3.5" />
            Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'DOCTOR':
        return <Stethoscope className="h-4 w-4 text-[#398f8b]" />;
      case 'HOSPITAL':
        return <Building2 className="h-4 w-4 text-blue-600" />;
      case 'LAB_TEST':
        return <FlaskConical className="h-4 w-4 text-emerald-600" />;
      case 'SURGERY':
        return <Syringe className="h-4 w-4 text-purple-600" />;
      case 'CARE_SERVICE':
        return <HeartPulse className="h-4 w-4 text-rose-600" />;
      default:
        return <Calendar className="h-4 w-4 text-slate-500" />;
    }
  };

  const getEntityName = (req) => {
    if (req.requestType === 'DOCTOR' && req.doctorId) {
      const d = req.doctorId;
      return d.firstName ? `Dr. ${d.firstName} ${d.lastName}` : (d.name || d.userId?.name || 'Doctor Appointment');
    }
    if (req.requestType === 'HOSPITAL' && req.hospitalId) return req.hospitalId.name || 'Hospital Visit';
    if (req.requestType === 'LAB_TEST' && req.labTestId) return req.labTestId.name || 'Diagnostic Lab Test';
    if (req.requestType === 'SURGERY' && req.surgeryId) return req.surgeryId.name || 'Surgical Procedure Consultation';
    if (req.requestType === 'CARE_SERVICE' && req.careServiceId) return req.careServiceId.name || 'Care Service';
    return req.targetName || 'Medical Appointment';
  };

  const getEntityLink = (req) => {
    if (req.requestType === 'DOCTOR' && req.doctorId?._id) return `/doctors/${req.doctorId._id}`;
    if (req.requestType === 'HOSPITAL' && req.hospitalId?._id) return `/hospitals/${req.hospitalId._id}`;
    if (req.requestType === 'LAB_TEST' && req.labTestId?._id) return `/lab-tests/${req.labTestId._id}`;
    if (req.requestType === 'SURGERY' && req.surgeryId?._id) return `/surgeries/${req.surgeryId._id}`;
    if (req.requestType === 'CARE_SERVICE' && req.careServiceId?.slug) return `/care-services/${req.careServiceId.slug}`;
    return null;
  };

  const filteredRequests = requests.filter((r) => {
    if (activeTab === 'ALL') return true;
    return r.status === activeTab;
  });

  const counts = {
    ALL: requests.length,
    PENDING: requests.filter((r) => r.status === 'PENDING').length,
    CONFIRMED: requests.filter((r) => r.status === 'CONFIRMED').length,
    CANCELLED: requests.filter((r) => r.status === 'CANCELLED').length,
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 pb-16">
      <Container className="max-w-[1000px] space-y-6">
        {/* Header Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">My Appointment Requests</h1>
            <p className="mt-1 text-sm text-slate-500">
              Track real-time status and medical coordinator updates for your bookings.
            </p>
          </div>

          <Link
            to="/doctors"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#398f8b] px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-[#307c79] transition-colors shrink-0"
          >
            + New Appointment
          </Link>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 p-4 border border-red-200 text-sm text-red-700 flex items-center gap-2.5">
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {['ALL', 'PENDING', 'CONFIRMED', 'CANCELLED'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
                activeTab === tab
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <span>{tab === 'ALL' ? 'All Requests' : tab.charAt(0) + tab.slice(1).toLowerCase()}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  activeTab === tab ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {counts[tab]}
              </span>
            </button>
          ))}
        </div>

        {/* Requests List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse h-40 bg-white rounded-2xl shadow-sm border border-slate-100"></div>
            ))}
          </div>
        ) : filteredRequests.length > 0 ? (
          <div className="space-y-4">
            {filteredRequests.map((req) => {
              const entityLink = getEntityLink(req);
              const entityName = getEntityName(req);

              return (
                <div
                  key={req._id}
                  className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-md transition-shadow space-y-4"
                >
                  {/* Top Bar: Service Type & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">
                        {getTypeIcon(req.requestType)}
                        {req.requestType?.replace(/_/g, ' ')}
                      </span>
                      <span className="text-xs text-slate-400">
                        Requested on {new Date(req.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>

                    <div>{getStatusBadge(req.status)}</div>
                  </div>

                  {/* Center: Title & Schedule */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      {entityLink ? (
                        <Link
                          to={entityLink}
                          className="text-lg font-bold text-slate-900 hover:text-[#398f8b] transition-colors inline-flex items-center gap-1.5 group"
                        >
                          <span>{entityName}</span>
                          <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-[#398f8b] group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      ) : (
                        <h3 className="text-lg font-bold text-slate-900">{entityName}</h3>
                      )}

                      {/* Doctor Speciality if available */}
                      {req.requestType === 'DOCTOR' && req.doctorId?.specialities && (
                        <p className="text-xs font-medium text-[#398f8b]">
                          {req.doctorId.specialities.map((s) => s.name).join(', ')}
                        </p>
                      )}

                      {/* Preferred Schedule Badge */}
                      <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
                        {req.preferredDate && (
                          <span className="inline-flex items-center gap-1.5 bg-slate-50 text-slate-700 font-semibold px-3 py-1.5 rounded-lg border border-slate-200">
                            <Calendar className="h-3.5 w-3.5 text-[#398f8b]" />
                            {new Date(req.preferredDate).toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        )}

                        {req.preferredTime && (
                          <span className="inline-flex items-center gap-1.5 bg-slate-50 text-slate-700 font-semibold px-3 py-1.5 rounded-lg border border-slate-200">
                            <Clock className="h-3.5 w-3.5 text-[#398f8b]" />
                            {req.preferredTime}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2.5 shrink-0 pt-2 md:pt-0">
                      {entityLink && (
                        <Link
                          to={entityLink}
                          className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-center"
                        >
                          View Service
                        </Link>
                      )}

                      {req.status === 'PENDING' && (
                        <button
                          type="button"
                          disabled={cancellingId === req._id}
                          onClick={() => handleCancel(req._id)}
                          className="px-4 py-2 rounded-xl border border-rose-200 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors disabled:opacity-50"
                        >
                          {cancellingId === req._id ? 'Cancelling...' : 'Cancel'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Patient Details & Notes Section */}
                  <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 bg-slate-50/70 p-3 rounded-xl">
                    <div className="space-y-1">
                      <span className="text-slate-400 font-medium">Patient Details</span>
                      <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-slate-400" />
                        {req.patientName || 'Self'}
                        {req.patientAge ? ` (${req.patientAge} yrs, ${req.patientGender || ''})` : ''}
                      </p>
                      {req.patientPhone && (
                        <p className="text-slate-600 flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-slate-400" />
                          {req.patientPhone}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      {req.notes && (
                        <div>
                          <span className="text-slate-400 font-medium">Your Notes:</span>
                          <p className="italic text-slate-700 mt-0.5">"{req.notes}"</p>
                        </div>
                      )}

                      {req.adminNotes && (
                        <div className="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-slate-800 space-y-0.5 mt-1">
                          <span className="font-bold text-[#256c69] flex items-center gap-1">
                            <MessageSquare className="h-3.5 w-3.5" /> Coordinator Note:
                          </span>
                          <p className="text-xs">{req.adminNotes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-white p-12 text-center border border-slate-200/80 shadow-sm space-y-4">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-[#398f8b] mb-1">
              <Calendar className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No {activeTab === 'ALL' ? '' : activeTab.toLowerCase()} requests found</h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
              {activeTab === 'ALL'
                ? "You haven't requested any medical appointments yet. Explore our verified doctors, hospitals, lab tests, and surgeries to get started."
                : `You currently have zero ${activeTab.toLowerCase()} appointments.`}
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                to="/doctors"
                className="rounded-xl bg-[#398f8b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#307c79] transition-colors shadow-sm"
              >
                Find Doctors
              </Link>
              <Link
                to="/hospitals"
                className="rounded-xl bg-white border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                Explore Hospitals
              </Link>
              <Link
                to="/lab-tests"
                className="rounded-xl bg-white border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                Book Lab Tests
              </Link>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
