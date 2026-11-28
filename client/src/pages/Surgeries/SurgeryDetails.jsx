import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Syringe,
  Clock,
  Activity,
  AlertTriangle,
  ShieldAlert,
  ChevronLeft,
  Calendar,
  CheckCircle2,
  AlertCircle,
  FileText,
  HeartHandshake,
  Share2
} from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';
import BookingModal from '../../components/booking/BookingModal';

export default function SurgeryDetails() {
  const { id } = useParams();
  const [surgery, setSurgery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    const fetchSurgery = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await publicService.getSurgeryById(id);
        const surgObj = data?.surgery || data?.data || data;
        if (!surgObj || !surgObj._id) {
          throw new Error('Surgery details not found');
        }
        setSurgery(surgObj);
      } catch (err) {
        setError('Surgery not found or an error occurred while loading details.');
      } finally {
        setLoading(false);
      }
    };
    fetchSurgery();
  }, [id]);

  const surgName = surgery?.name || 'Surgery Details';

  useSEO({
    title: surgery ? `${surgName} - Procedure, Cost & Recovery | Sehat Buddy` : 'Surgery Details | Sehat Buddy',
    description: surgery
      ? `Learn about ${surgName}, procedure steps, recovery time, estimated costs, and book a free specialist consultation on Sehat Buddy.`
      : 'View surgery details and cost estimates on Sehat Buddy.',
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

  if (error || !surgery) {
    return (
      <div className="bg-slate-50 min-h-screen py-16">
        <Container className="max-w-[700px] text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500 mb-4">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Surgery Not Found</h2>
          <p className="mt-2 text-slate-600">{error || 'The procedure you are looking for does not exist or has been removed.'}</p>
          <Link
            to="/surgeries"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#398f8b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#307c79] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Surgeries
          </Link>
        </Container>
      </div>
    );
  }

  const formatCost = (min, max) => {
    if (min && max) {
      return `₹${Number(min).toLocaleString('en-IN')} - ₹${Number(max).toLocaleString('en-IN')}`;
    }
    if (min) return `From ₹${Number(min).toLocaleString('en-IN')}`;
    if (surgery.estimatedCost) return `₹${Number(surgery.estimatedCost).toLocaleString('en-IN')}`;
    return 'Cost Upon Consultation';
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16 pt-6">
      <Container className="max-w-[1100px] space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/surgeries"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#398f8b] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to all Surgeries
          </Link>

          <button
            type="button"
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: surgName, url: window.location.href });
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

        {/* Header Hero Card */}
        <div className="rounded-2xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)] flex flex-col md:flex-row justify-between gap-6">
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#398f8b]/10 text-[#246c68] border border-[#398f8b]/20">
                <Syringe className="h-3.5 w-3.5" />
                {surgery.category || 'Surgical Procedure'}
              </span>
              {surgery.isPopular && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                  Popular Procedure
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{surgName}</h1>
            {surgery.shortDescription && (
              <p className="text-slate-600 text-sm leading-relaxed max-w-2xl font-normal">
                {surgery.shortDescription}
              </p>
            )}

            {/* Quick Metrics Bar */}
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-slate-600">
              {surgery.estimatedDuration && (
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <Clock className="h-4 w-4 text-[#398f8b]" />
                  <span>Duration: <strong className="text-slate-800">{surgery.estimatedDuration}</strong></span>
                </div>
              )}
              {surgery.recoveryInformation && (
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <Activity className="h-4 w-4 text-[#398f8b]" />
                  <span>Fast Recovery Assistance</span>
                </div>
              )}
            </div>
          </div>

          {/* Cost & Booking CTA */}
          <div className="shrink-0 flex flex-col justify-between items-start md:items-end border-t border-slate-100 pt-6 md:border-0 md:pt-0 min-w-[260px]">
            <div className="text-left md:text-right mb-4">
              <span className="text-xs text-slate-400 font-medium block mb-1">Estimated Cost Package</span>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {formatCost(surgery.estimatedCostMin, surgery.estimatedCostMax)}
              </span>
              <span className="text-[11px] text-emerald-600 font-semibold block mt-1">
                Zero Cost EMI & Insurance Support
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#398f8b] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#307c79] hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2"
            >
              <Calendar className="h-4 w-4" />
              Book Free Consultation
            </button>
          </div>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Procedure Overview */}
            {(surgery.procedureOverview || surgery.description) && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-[#398f8b]" />
                  Procedure Overview
                </h2>
                <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line space-y-3">
                  {surgery.procedureOverview || surgery.description}
                </div>
              </div>
            )}

            {/* Common Indications */}
            {surgery.commonIndications && surgery.commonIndications.length > 0 && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#398f8b]" />
                  When is this Surgery Recommended?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {surgery.commonIndications.map((ind, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-sm text-slate-700 font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#398f8b] shrink-0" />
                      <span>{ind}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recovery & Post-Op Care */}
            {surgery.recoveryInformation && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-[#398f8b]" />
                  Recovery & Post-Operative Care
                </h2>
                <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-100 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {surgery.recoveryInformation}
                </div>
              </div>
            )}

            {/* Preparation Instructions */}
            {surgery.preparationInstructions && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-[#398f8b]" />
                  Pre-Surgery Preparation
                </h2>
                <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {surgery.preparationInstructions}
                </div>
              </div>
            )}

            {/* Risks & Considerations */}
            {surgery.risksAndConsiderations && (
              <div className="rounded-2xl bg-rose-50/70 p-6 border border-rose-200/80 space-y-3">
                <h2 className="text-sm font-bold text-rose-900 flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-rose-600" />
                  Potential Risks & Medical Considerations
                </h2>
                <p className="text-xs text-rose-800 leading-relaxed whitespace-pre-line">
                  {surgery.risksAndConsiderations}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Surgery Care Guarantee */}
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <HeartHandshake className="h-5 w-5 text-[#398f8b]" />
                Sehat Buddy Surgical Care
              </h3>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#398f8b] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block text-xs">Dedicated Care Coordinator</strong>
                    <span className="text-xs text-slate-500">Assistance from consultation to post-op discharge.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#398f8b] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block text-xs">Free Second Medical Opinion</strong>
                    <span className="text-xs text-slate-500">Consult top senior surgeons before proceeding.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#398f8b] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block text-xs">Full Insurance Paperwork Support</strong>
                    <span className="text-xs text-slate-500">Hassle-free cashless approval assistance.</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#398f8b] to-[#2c7774] text-white font-semibold text-sm shadow hover:shadow-md transition-all text-center"
                >
                  Book Free Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        requestType="SURGERY"
        entityId={surgery?._id}
        entityName={surgName}
      />
    </div>
  );
}
