import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  User,
  MapPin,
  Building2,
  Stethoscope,
  Clock,
  ChevronLeft,
  Calendar,
  AlertCircle,
  Languages,
  Award,
  Share2
} from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';
import BookingModal from '../../components/booking/BookingModal';

export default function DoctorDetails() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await publicService.getDoctorById(id);
        const docObj = data?.doctor || data?.data || data;
        if (!docObj || !docObj._id) {
          throw new Error('Doctor details not found');
        }
        setDoctor(docObj);
      } catch (err) {
        setError('Doctor not found or an error occurred while loading details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const docName = doctor
    ? doctor.firstName
      ? `Dr. ${doctor.firstName} ${doctor.lastName}`
      : doctor.userId?.name
      ? `Dr. ${doctor.userId.name}`
      : 'Doctor Details'
    : 'Doctor Details';

  const specialityNames = doctor?.specialities?.map((s) => s.name).join(', ') || doctor?.speciality?.name || 'General Physician';
  const experienceYears = doctor?.experience ?? doctor?.experienceYears ?? 0;

  useSEO({
    title: doctor ? `${docName} - ${specialityNames} | Sehat Buddy` : 'Doctor Details | Sehat Buddy',
    description: doctor
      ? `Book an appointment with ${docName}, ${specialityNames} with ${experienceYears} years of medical experience on Sehat Buddy.`
      : 'View doctor profile and book consultation on Sehat Buddy.',
  });

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-8">
        <Container className="max-w-[1100px]">
          <div className="animate-pulse space-y-6">
            <div className="h-60 rounded-2xl bg-slate-200"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 h-96 rounded-2xl bg-slate-200"></div>
              <div className="h-96 rounded-2xl bg-slate-200"></div>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="bg-slate-50 min-h-screen py-16">
        <Container className="max-w-[700px] text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500 mb-4">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Doctor Profile Not Found</h2>
          <p className="mt-2 text-slate-600">{error || 'The doctor you are looking for does not exist or has been removed.'}</p>
          <Link
            to="/doctors"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#398f8b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#307c79] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Doctors
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-16 pt-6">
      <Container className="max-w-[1100px] space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#398f8b] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to all Doctors
          </Link>

          <button
            type="button"
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: docName, url: window.location.href });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
              }
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 bg-white px-3 py-1.5 rounded-md border border-slate-200 transition-colors shadow-sm"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share
          </button>
        </div>

        {/* Doctor Header Profile Card */}
        <div className="rounded-2xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)] flex flex-col md:flex-row justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {/* Avatar */}
            <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl bg-slate-100 border-2 border-slate-200/60 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
              {doctor.profileImage ? (
                <img src={doctor.profileImage} alt={docName} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full bg-teal-50 flex items-center justify-center text-[#398f8b]">
                  <User className="h-16 w-16 text-[#398f8b]/70" />
                </div>
              )}
            </div>

            {/* Basic Info */}
            <div className="space-y-2 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{docName}</h1>
              <p className="text-sm font-semibold text-[#398f8b]">{specialityNames}</p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-600 pt-1">
                <span className="flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md font-medium text-slate-700">
                  <Award className="h-3.5 w-3.5 text-[#398f8b]" />
                  {experienceYears} Years Experience
                </span>
                {doctor.consultationType && (
                  <span className="bg-teal-50 text-[#256c69] px-2.5 py-1 rounded-md font-medium border border-teal-200">
                    {doctor.consultationType.replace('_', ' ')}
                  </span>
                )}
              </div>

              {doctor.qualifications && doctor.qualifications.length > 0 && (
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pt-1">
                  {doctor.qualifications.map((q, i) => (
                    <span key={i} className="text-xs bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                      {q}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Fee & Action */}
          <div className="shrink-0 flex flex-col justify-between items-center sm:items-end border-t border-slate-100 pt-6 md:border-0 md:pt-0 min-w-[220px]">
            <div className="text-center sm:text-right mb-4">
              <span className="text-xs text-slate-400 font-medium block mb-1">Consultation Fee</span>
              <span className="text-3xl font-extrabold text-slate-900">₹{doctor.consultationFee ?? 500}</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Pay Online or at Clinic</span>
            </div>

            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#398f8b] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#307c79] hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </button>
          </div>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* About Doctor */}
            {doctor.about && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <User className="h-5 w-5 text-[#398f8b]" />
                  About {docName}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {doctor.about}
                </p>
              </div>
            )}

            {/* Availability Schedule */}
            {doctor.availability && doctor.availability.length > 0 && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-[#398f8b]" />
                  Weekly Availability Schedule
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {doctor.availability.map((slot, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-sm"
                    >
                      <span className="font-semibold text-slate-800 capitalize">{slot.day?.toLowerCase()}</span>
                      <span className="font-medium text-[#398f8b] bg-white px-2.5 py-1 rounded-md border border-slate-200 text-xs">
                        {slot.startTime} - {slot.endTime}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Clinic / Hospital Locations */}
            {doctor.locations && doctor.locations.length > 0 && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[#398f8b]" />
                  Practice Locations & Clinics
                </h2>
                <div className="space-y-3">
                  {doctor.locations.map((loc, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3 text-sm text-slate-700"
                    >
                      <Building2 className="h-5 w-5 text-[#398f8b] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-slate-900">{loc.address}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {[loc.locality, loc.city, loc.state, loc.pincode].filter(Boolean).join(', ')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Details Box */}
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-3 text-sm">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                Professional Details
              </h3>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500">Gender</span>
                <span className="font-semibold text-slate-800 capitalize">{doctor.gender?.toLowerCase() || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500">Experience</span>
                <span className="font-semibold text-slate-800">{experienceYears} Years</span>
              </div>
              {doctor.registrationNumber && (
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500">Reg. No.</span>
                  <span className="font-semibold text-slate-800">{doctor.registrationNumber}</span>
                </div>
              )}
              {doctor.languages && doctor.languages.length > 0 && (
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Languages</span>
                  <span className="font-semibold text-slate-800">{doctor.languages.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        requestType="DOCTOR"
        entityId={doctor?._id}
        entityName={docName}
      />
    </div>
  );
}
