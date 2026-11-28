import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HeartPulse, CheckCircle2, ChevronLeft, Calendar, Info } from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';
import BookingModal from '../../components/booking/BookingModal';

export default function CareServiceDetails() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const data = await publicService.getCareServiceBySlug(slug);
        const s = data?.careService || data?.data || data;
        setService(s);
      } catch (err) {
        setError('Care Service not found or an error occurred.');
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [slug]);

  const serviceName = service ? service.name : 'Care Service Details';
  
  useSEO({
    title: service ? `${serviceName} | Sehat Buddy` : 'Care Service Details | Sehat Buddy',
    description: service ? service.shortDescription || `Book ${serviceName} online at Sehat Buddy.` : 'View care service details',
  });

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-8">
        <Container className="max-w-[1000px]">
          <div className="animate-pulse space-y-6">
            <div className="h-64 rounded-[12px] bg-slate-200"></div>
            <div className="h-40 rounded-[12px] bg-slate-200"></div>
          </div>
        </Container>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="bg-slate-50 min-h-screen py-20">
        <Container className="max-w-[1000px] text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-6">
            <HeartPulse className="h-8 w-8 text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Oops!</h2>
          <p className="mt-2 text-slate-600">{error}</p>
          <Link to="/care-services" className="mt-8 inline-block font-semibold text-[#398f8b] hover:underline">
            &larr; Back to Care Services
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <Container className="max-w-[1000px]">
        {/* Navigation */}
        <Link 
          to="/care-services" 
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-8 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Care Services
        </Link>

        <div className="space-y-6">
          {/* Header Card */}
          <div className="rounded-[12px] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] border border-slate-100 overflow-hidden">
            {/* Banner/Header Image */}
            <div className="h-56 md:h-72 w-full bg-[#f4fafa] relative">
              {service.imageUrl ? (
                <img 
                  src={service.imageUrl} 
                  alt={serviceName} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <HeartPulse className="h-24 w-24 text-[#398f8b] opacity-20" />
                </div>
              )}
            </div>

            <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6">
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-slate-900 md:text-4xl leading-tight">{serviceName}</h1>
                {service.shortDescription && (
                  <p className="mt-3 text-base text-slate-600 max-w-2xl leading-relaxed">
                    {service.shortDescription}
                  </p>
                )}
                
                <div className="mt-6 flex items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Available Now
                  </span>
                </div>
              </div>

              <div className="shrink-0 flex flex-col justify-end border-t border-slate-100 pt-6 md:border-0 md:pt-0 min-w-[200px]">
                <div className="mb-4 flex flex-col md:items-end">
                  <span className="text-sm font-medium text-slate-500 mb-1">Starting From</span>
                  <span className="text-4xl font-extrabold text-slate-900">₹{service.basePrice}</span>
                </div>
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-[8px] bg-[#398f8b] px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-all hover:bg-[#307c79] focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2 active:scale-[0.98]"
                >
                  <Calendar className="h-5 w-5" />
                  Book Service
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {service.description && (
                <div className="rounded-[12px] bg-white p-6 md:p-8 shadow-sm border border-slate-100">
                  <h2 className="text-xl font-bold text-slate-900 mb-5">About This Service</h2>
                  <div 
                    className="prose prose-slate prose-sm md:prose-base max-w-none text-slate-600"
                    dangerouslySetInnerHTML={{ __html: service.description }}
                  />
                </div>
              )}
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {service.features && service.features.length > 0 && (
                <div className="rounded-[12px] bg-white p-6 shadow-sm border border-slate-100">
                  <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#398f8b]" />
                    Key Features
                  </h2>
                  <ul className="space-y-4">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                        <div className="h-1.5 w-1.5 rounded-full bg-[#398f8b] mt-1.5 shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-[12px] bg-slate-50 p-6 border border-slate-200">
                <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Info className="h-4 w-4 text-slate-500" />
                  Need Help Deciding?
                </h2>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  Our care coordinators are available to answer your questions and help you choose the right service.
                </p>
                <button 
                  onClick={() => alert('Contact Support')}
                  className="w-full rounded-md bg-white border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Contact Support
                </button>
              </div>
            </div>

          </div>
        </div>
      </Container>

      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        requestType="CARE_SERVICE"
        entityId={service?._id}
        entityName={serviceName}
      />
    </div>
  );
}
