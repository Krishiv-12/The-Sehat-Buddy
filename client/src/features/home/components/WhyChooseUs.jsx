import {
  ShieldCheck,
  CalendarDays,
  LockKeyhole,
  MonitorCheck,
  Play,
} from 'lucide-react';
import { Container } from '../../../components/common/Container';

const DEFAULT_FEATURES = [
  {
    title: 'Verified Healthcare Professionals',
    description: 'Every doctor and clinic is background-checked and licensed.',
    icon: ShieldCheck,
  },
  {
    title: 'Easy & Fast Bookings',
    description: 'Request doctor, hospital, or lab appointments in clicks.',
    icon: CalendarDays,
  },
  {
    title: 'Secure & Reliable',
    description: 'Your health records and personal data stay protected.',
    icon: LockKeyhole,
  },
  {
    title: 'Comprehensive Care',
    description: 'Doctors, diagnostics, and surgical care in one place.',
    icon: MonitorCheck,
  },
];

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-start rounded-2xl border border-teal-100/80 bg-white/90 p-4 sm:p-5 text-left shadow-sm transition-all duration-200 hover:border-[#398f8b]/30 hover:shadow-md">
    <div className="mb-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e1f4f2] text-[#168c87]">
      <Icon className="h-5 w-5" strokeWidth={1.9} />
    </div>

    <h3 className="text-[14.5px] sm:text-[15px] font-bold leading-snug text-[#142c3d]">
      {title}
    </h3>

    <p className="mt-1.5 text-[12.5px] sm:text-[13px] font-medium leading-relaxed text-slate-500">
      {description}
    </p>
  </div>
);

const VisualPanel = ({ brand, imageSrc, videoLabel, onWatchVideo }) => (
  <div className="relative h-[260px] w-full overflow-hidden sm:h-[310px] lg:h-auto lg:w-[40%] lg:min-w-[360px]">
    <div className="absolute inset-0 bg-[#eaf6f5]" aria-hidden="true" />

    <div
      className="absolute -left-[18%] bottom-[-8%] h-[88%] w-[108%] rotate-[-3deg] rounded-[42%_58%_48%_52%/55%_48%_52%_45%] bg-[#bfe9e5]"
      aria-hidden="true"
    />

    <div
      className="absolute -left-[10%] bottom-[-3%] h-[78%] w-[94%] rotate-[-2deg] rounded-[48%_52%_50%_50%/58%_44%_56%_42%] bg-[#ccefeb]"
      aria-hidden="true"
    />

    {imageSrc && (
      <img
        src={imageSrc}
        alt={`${brand} doctor using a tablet`}
        loading="lazy"
        className="absolute bottom-0 left-[2%] z-10 h-[92%] w-auto max-w-none object-contain object-bottom sm:left-[6%] lg:left-[2%]"
      />
    )}

    <div className="absolute right-5 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center sm:right-8 lg:right-6">
      <button
        type="button"
        onClick={onWatchVideo}
        aria-label={`Watch how ${brand} works`}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#269c98] shadow-[0_8px_24px_rgba(26,102,100,0.2)] ring-4 ring-white/50 transition-all duration-300 hover:scale-105"
      >
        <Play className="ml-0.5 h-4 w-4" fill="currentColor" strokeWidth={0} />
      </button>

      <p className="mt-2.5 max-w-[110px] rounded-lg bg-white/80 px-2 py-1 text-center text-[10.5px] leading-tight text-[#173c4a] backdrop-blur-sm">
        {videoLabel ?? (
          <>
            Watch how <span className="font-bold">{brand}</span> works
          </>
        )}
      </p>
    </div>
  </div>
);

export const WhyChooseUs = ({
  brand = 'Sehat Buddy',
  imageSrc,
  features = DEFAULT_FEATURES,
  videoLabel,
  onWatchVideo,
}) => {
  return (
    <section className="border-y border-teal-100/60 bg-[#f6fbfa] py-12 md:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-[#dfeeee] bg-gradient-to-br from-[#f2faf9] to-white shadow-[0_10px_35px_rgba(20,44,61,0.04)]">
          <div className="flex flex-col lg:flex-row">
            <VisualPanel
              brand={brand}
              imageSrc={imageSrc}
              videoLabel={videoLabel}
              onWatchVideo={onWatchVideo}
            />

            <div className="flex flex-1 flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
              <div className="mb-6 text-center lg:text-left">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#398f8b]">
                  Why Trust Us
                </span>
                <h2 className="mt-1 text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#142c3d] sm:text-[26px]">
                  Why Choose The {brand}?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {features.map((feature) => (
                  <FeatureCard key={feature.title} {...feature} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
