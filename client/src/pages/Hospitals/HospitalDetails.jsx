import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Building2,
  CheckCircle2,
  ChevronLeft,
  Calendar,
  Clock,
  Bed,
  ShieldCheck,
  Stethoscope,
  ExternalLink,
  AlertCircle,
  Share2
} from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';
import BookingModal from '../../components/booking/BookingModal';

export default function HospitalDetails() {
  const { id } = useParams();
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState(null);

  useEffect(() => {
    const fetchHospital = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await publicService.getHospitalById(id);
        const hosp = data?.hospital || data?.data || data;
        if (!hosp || !hosp._id) {
          throw new Error('Hospital details not found');
        }
        setHospital(hosp);
      } catch (err) {
        setError('Hospital not found or an error occurred while loading details.');
      } finally {
        setLoading(false);
      }
    };
    fetchHospital();
  }, [id]);

  const hospName = hospital?.name || 'Hospital Details';
  const fullAddress = hospital
    ? [hospital.address, hospital.locality, hospital.city, hospital.state, hospital.pincode]
        .filter(Boolean)
        .join(', ')
    : '';

  useSEO({
    title: hospital ? `${hospName} in ${hospital.city || 'India'} | Sehat Buddy` : 'Hospital Details | Sehat Buddy',
    description: hospital
      ? `Book an appointment at ${hospName} located in ${hospital.city || ''}, ${hospital.state || ''}. Check facilities, specialities, and doctors.`
      : 'View hospital details on Sehat Buddy.',
  });

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-8">
        <Container className="max-w-[1100px]">
          <div className="animate-pulse space-y-6">
            <div className="h-64 rounded-2xl bg-slate-200"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 h-96 rounded-2xl bg-slate-200"></div>
              <div className="h-96 rounded-2xl bg-slate-200"></div>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (error || !hospital) {
    return (
      <div className="bg-slate-50 min-h-screen py-16">
        <Container className="max-w-[700px] text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500 mb-4">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Hospital Not Found</h2>
          <p className="mt-2 text-slate-600">{error || 'The hospital you are looking for does not exist or has been removed.'}</p>
          <Link
            to="/hospitals"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#398f8b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#307c79] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Hospitals
          </Link>
        </Container>
      </div>
    );
  }

  const formatHospitalType = (type) => {
    if (!type) return 'Hospital';
    return type.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16 pt-6">
      <Container className="max-w-[1100px] space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/hospitals"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#398f8b] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to all Hospitals
          </Link>

          <button
            type="button"
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: hospName, url: window.location.href });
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

        {/* Hero Banner & Identity Header */}
        <div className="overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
          {/* Cover Header */}
          <div className="relative h-40 sm:h-56 md:h-64 w-full bg-gradient-to-r from-teal-800 via-[#398f8b] to-slate-800 flex items-center justify-center overflow-hidden">
            {hospital.coverImage ? (
              <img
                src={hospital.coverImage}
                alt={hospName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 opacity-15 flex items-center justify-center">
                <Building2 className="h-52 w-52 sm:h-64 sm:w-64 text-white transform -rotate-12" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
          </div>

          {/* Identity Body */}
          <div className="relative px-4 sm:px-8 pb-6 sm:pb-8 pt-4 sm:pt-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              {/* Logo + Badges + Title */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 min-w-0 flex-1">
                <div className="-mt-12 sm:-mt-16 h-20 w-20 sm:h-24 sm:w-24 rounded-2xl bg-white p-2 border-2 border-white shadow-lg overflow-hidden flex items-center justify-center shrink-0 relative z-10">
                  {hospital.logo ? (
                    <img src={hospital.logo} alt={hospName} className="h-full w-full object-contain" />
                  ) : (
                    <div className="h-full w-full rounded-xl bg-teal-50 flex items-center justify-center text-[#398f8b]">
                      <Building2 className="h-10 w-10 sm:h-11 sm:w-11" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-[#398f8b]/10 text-[#246c68] border border-[#398f8b]/20">
                      {formatHospitalType(hospital.hospitalType)}
                    </span>
                    {hospital.is24x7 && (
                      <span className="inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Clock className="h-3 w-3 shrink-0" /> 24x7 Open
                      </span>
                    )}
                    {hospital.emergencyAvailable && (
                      <span className="inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                        <ShieldCheck className="h-3 w-3 shrink-0" /> Emergency Care
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mt-2 break-words">
                    {hospName}
                  </h1>
                </div>
              </div>

              {/* Book Action Button */}
              <div className="shrink-0 w-full lg:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDoctorForBooking(null);
                    setIsBookingModalOpen(true);
                  }}
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#398f8b] px-6 py-3 sm:py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#307c79] hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2"
                >
                  <Calendar className="h-4 w-4" />
                  Book Hospital Appointment
                </button>
              </div>
            </div>

            {/* Address & Quick Stats Bar */}
            <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600">
              <div className="flex items-start gap-2.5 md:col-span-2">
                <MapPin className="h-5 w-5 text-[#398f8b] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-800">{fullAddress}</p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(hospName + ' ' + fullAddress)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#398f8b] hover:underline font-semibold mt-1"
                  >
                    View on Google Maps <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 md:justify-end text-xs">
                {hospital.numberOfBeds > 0 && (
                  <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                    <Bed className="h-4 w-4 text-[#398f8b]" />
                    <span className="font-semibold text-slate-700">{hospital.numberOfBeds} Beds</span>
                  </div>
                )}
                {hospital.establishedYear && (
                  <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                    <span className="text-slate-400">Est.</span>
                    <span className="font-semibold text-slate-700">{hospital.establishedYear}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* About / Description */}
            {hospital.description && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-[#398f8b]" />
                  About {hospName}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {hospital.description}
                </p>
              </div>
            )}

            {/* Specialities Provided */}
            {hospital.specialities && hospital.specialities.length > 0 && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Stethoscope className="h-5 w-5 text-[#398f8b]" />
                    Specialities & Departments
                  </h2>
                  <span className="text-xs font-semibold text-slate-400">
                    {hospital.specialities.length} Specialities
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {hospital.specialities.map((spec) => (
                    <div
                      key={spec._id || spec.name}
                      className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-teal-50/40 hover:border-teal-200 transition-colors"
                    >
                      <div className="h-9 w-9 rounded-lg bg-[#398f8b]/10 text-[#398f8b] flex items-center justify-center font-bold text-sm shrink-0">
                        {spec.name?.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">{spec.name}</p>
                        {spec.description && (
                          <p className="text-xs text-slate-500 truncate">{spec.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Facilities & Services */}
            {hospital.facilities && hospital.facilities.length > 0 && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#398f8b]" />
                  Facilities & Infrastructure
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {hospital.facilities.map((facility, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#398f8b] shrink-0" />
                      <span className="truncate">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Associated Doctors Section */}
            {hospital.doctors && hospital.doctors.length > 0 && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Stethoscope className="h-5 w-5 text-[#398f8b]" />
                    Associated Doctors at this Hospital
                  </h2>
                  <span className="text-xs font-semibold text-slate-400">
                    {hospital.doctors.length} Doctors
                  </span>
                </div>

                <div className="divide-y divide-slate-100">
                  {hospital.doctors.map((doc) => {
                    const docName = doc.firstName ? `Dr. ${doc.firstName} ${doc.lastName}` : (doc.userId?.name || 'Doctor');
                    return (
                      <div key={doc._id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                            {doc.profileImage ? (
                              <img src={doc.profileImage} alt={docName} className="h-full w-full object-cover" />
                            ) : (
                              <span className="text-slate-500 font-bold text-base">{docName.charAt(4) || 'D'}</span>
                            )}
                          </div>
                          <div>
                            <Link to={`/doctors/${doc._id}`} className="font-semibold text-slate-900 hover:text-[#398f8b] transition-colors">
                              {docName}
                            </Link>
                            <p className="text-xs text-[#398f8b] font-medium">
                              {doc.specialities?.map(s => s.name).join(', ') || 'Specialist'}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {doc.experience ? `${doc.experience} Years Exp.` : ''} {doc.consultationFee ? `• ₹${doc.consultationFee}` : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <Link
                            to={`/doctors/${doc._id}`}
                            className="flex-1 sm:flex-none text-center px-3 py-2 sm:py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            View Profile
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDoctorForBooking(doc);
                              setIsBookingModalOpen(true);
                            }}
                            className="flex-1 sm:flex-none text-center px-3.5 py-2 sm:py-1.5 rounded-lg bg-[#398f8b] text-xs font-semibold text-white hover:bg-[#307c79]"
                          >
                            Book
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Info Column */}
          <div className="space-y-6">
            {/* Quick Contact Card */}
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                Contact & Inquiries
              </h3>

              <div className="space-y-3.5 text-sm">
                {hospital.phone ? (
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-teal-50 text-[#398f8b] flex items-center justify-center shrink-0">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Phone</p>
                      <a href={`tel:${hospital.phone}`} className="font-semibold text-slate-800 hover:text-[#398f8b]">
                        {hospital.phone}
                      </a>
                    </div>
                  </div>
                ) : null}

                {hospital.email ? (
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-teal-50 text-[#398f8b] flex items-center justify-center shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-400">Email</p>
                      <a href={`mailto:${hospital.email}`} className="font-semibold text-slate-800 hover:text-[#398f8b] break-all block">
                        {hospital.email}
                      </a>
                    </div>
                  </div>
                ) : null}

                {hospital.website ? (
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-teal-50 text-[#398f8b] flex items-center justify-center shrink-0">
                      <Globe className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Official Website</p>
                      <a
                        href={hospital.website.startsWith('http') ? hospital.website : `https://${hospital.website}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#398f8b] hover:underline inline-flex items-center gap-1"
                      >
                        Visit Website <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#398f8b] to-[#2c7774] text-white font-semibold text-sm shadow hover:shadow-md transition-all text-center"
                >
                  Request Appointment
                </button>
              </div>
            </div>

            {/* Hospital Overview Card */}
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-3 text-sm">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                Overview
              </h3>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500">Hospital Type</span>
                <span className="font-semibold text-slate-800">{formatHospitalType(hospital.hospitalType)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Beds</span>
                <span className="font-semibold text-slate-800">{hospital.numberOfBeds || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500">Established</span>
                <span className="font-semibold text-slate-800">{hospital.establishedYear || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500">24/7 Hours</span>
                <span className="font-semibold text-emerald-600">{hospital.is24x7 ? 'Yes' : 'No'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Emergency Services</span>
                <span className="font-semibold text-emerald-600">{hospital.emergencyAvailable ? 'Available' : 'No'}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Appointment Request Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        requestType={selectedDoctorForBooking ? 'DOCTOR' : 'HOSPITAL'}
        entityId={selectedDoctorForBooking ? selectedDoctorForBooking._id : hospital._id}
        entityName={selectedDoctorForBooking ? `Dr. ${selectedDoctorForBooking.firstName} ${selectedDoctorForBooking.lastName} (${hospName})` : hospName}
      />
    </div>
  );
}
