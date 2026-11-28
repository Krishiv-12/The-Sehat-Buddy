import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FlaskConical,
  Clock,
  Activity,
  CheckCircle2,
  ChevronLeft,
  Calendar,
  AlertCircle,
  ShieldCheck,
  Tag,
  Share2
} from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';
import BookingModal from '../../components/booking/BookingModal';

export default function LabTestDetails() {
  const { id } = useParams();
  const [labTest, setLabTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    const fetchLabTest = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await publicService.getLabTestById(id);
        const testObj = data?.labTest || data?.data || data;
        if (!testObj || !testObj._id) {
          throw new Error('Lab Test details not found');
        }
        setLabTest(testObj);
      } catch (err) {
        setError('Lab Test not found or an error occurred while loading details.');
      } finally {
        setLoading(false);
      }
    };
    fetchLabTest();
  }, [id]);

  const testName = labTest ? labTest.name : 'Lab Test Details';

  useSEO({
    title: labTest ? `${testName} - Diagnostic Test | Sehat Buddy` : 'Lab Test Details | Sehat Buddy',
    description: labTest
      ? `Book ${testName} with sample pickup. ${labTest.shortDescription || 'Certified lab diagnostic test with fast reports.'}`
      : 'View lab test details and pricing on Sehat Buddy.',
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

  if (error || !labTest) {
    return (
      <div className="bg-slate-50 min-h-screen py-16">
        <Container className="max-w-[700px] text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500 mb-4">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Lab Test Not Found</h2>
          <p className="mt-2 text-slate-600">{error || 'The test you are looking for does not exist or has been removed.'}</p>
          <Link
            to="/lab-tests"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#398f8b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#307c79] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Lab Tests
          </Link>
        </Container>
      </div>
    );
  }

  const discountPercent =
    labTest.discountedPrice && labTest.price > labTest.discountedPrice
      ? Math.round(((labTest.price - labTest.discountedPrice) / labTest.price) * 100)
      : null;

  return (
    <div className="bg-slate-50 min-h-screen pb-16 pt-6">
      <Container className="max-w-[1100px] space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/lab-tests"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#398f8b] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to all Lab Tests
          </Link>

          <button
            type="button"
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: testName, url: window.location.href });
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
                <FlaskConical className="h-3.5 w-3.5" />
                {labTest.category || 'Diagnostic Test'}
              </span>
              {labTest.isPopular && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                  <Tag className="h-3 w-3" /> Most Booked
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{testName}</h1>
            {labTest.shortDescription && (
              <p className="text-slate-600 text-sm leading-relaxed max-w-2xl font-normal">
                {labTest.shortDescription}
              </p>
            )}

            {/* Quick Test Attributes Bar */}
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-slate-600">
              {labTest.sampleType && (
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <FlaskConical className="h-4 w-4 text-[#398f8b]" />
                  <span>Sample: <strong className="text-slate-800">{labTest.sampleType}</strong></span>
                </div>
              )}
              {labTest.reportTime && (
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <Clock className="h-4 w-4 text-[#398f8b]" />
                  <span>Report in: <strong className="text-slate-800">{labTest.reportTime}</strong></span>
                </div>
              )}
              {labTest.parametersCovered && labTest.parametersCovered.length > 0 && (
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <Activity className="h-4 w-4 text-[#398f8b]" />
                  <span><strong className="text-slate-800">{labTest.parametersCovered.length}</strong> Parameters</span>
                </div>
              )}
            </div>
          </div>

          {/* Pricing & Booking CTA */}
          <div className="shrink-0 flex flex-col justify-between items-start md:items-end border-t border-slate-100 pt-6 md:border-0 md:pt-0 min-w-[240px]">
            <div className="text-left md:text-right mb-4">
              <span className="text-xs text-slate-400 font-medium block mb-1">Test Price</span>
              {labTest.discountedPrice ? (
                <div className="flex items-baseline gap-2 justify-start md:justify-end">
                  <span className="text-3xl font-extrabold text-slate-900">₹{labTest.discountedPrice}</span>
                  <span className="text-base text-slate-400 line-through">₹{labTest.price}</span>
                  {discountPercent && (
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-3xl font-extrabold text-slate-900">₹{labTest.price}</span>
              )}
              <span className="text-[11px] text-slate-500 block mt-1">Includes Home Sample Pickup</span>
            </div>

            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#398f8b] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#307c79] hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2"
            >
              <Calendar className="h-4 w-4" />
              Book Lab Test Now
            </button>
          </div>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            {labTest.description && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-[#398f8b]" />
                  About This Test
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {labTest.description}
                </p>
              </div>
            )}

            {/* Parameters Covered */}
            {labTest.parametersCovered && labTest.parametersCovered.length > 0 && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#398f8b]" />
                    Parameters Covered ({labTest.parametersCovered.length})
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {labTest.parametersCovered.map((param, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-sm text-slate-700 font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#398f8b] shrink-0" />
                      <span>{param}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Preparation Instructions */}
            {labTest.preparationInstructions && (
              <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#398f8b]" />
                  Pre-Test Preparation Instructions
                </h2>
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/70 text-sm text-amber-900 leading-relaxed whitespace-pre-line">
                  {labTest.preparationInstructions}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Safe & Certified Highlights */}
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                Why Book With Sehat Buddy?
              </h3>
              <div className="space-y-3.5 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="h-7 w-7 rounded-lg bg-teal-50 text-[#398f8b] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">100% Certified Labs</p>
                    <p className="text-xs text-slate-500">NABL & ICMR accredited partner diagnostic labs.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-7 w-7 rounded-lg bg-teal-50 text-[#398f8b] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Fast Digital Reports</p>
                    <p className="text-xs text-slate-500">Delivered directly to your email & account dashboard.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-7 w-7 rounded-lg bg-teal-50 text-[#398f8b] flex items-center justify-center shrink-0 mt-0.5">
                    <FlaskConical className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Trained Phlebotomists</p>
                    <p className="text-xs text-slate-500">Painless sample collection with hygienic single-use kits.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#398f8b] to-[#2c7774] text-white font-semibold text-sm shadow hover:shadow-md transition-all text-center"
                >
                  Book Appointment Now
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
        requestType="LAB_TEST"
        entityId={labTest?._id}
        entityName={testName}
      />
    </div>
  );
}
