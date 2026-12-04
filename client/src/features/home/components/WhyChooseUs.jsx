import { useRef, useState } from 'react';
import {
  ShieldCheck,
  CalendarDays,
  LockKeyhole,
  MonitorCheck,
  Play,
  Pause,
} from 'lucide-react';
import { Container } from '../../../components/common/Container';

const DEFAULT_VIDEO_URL = 'https://assets.mixkit.co/videos/17469/17469-720.mp4';
const FALLBACK_VIDEO_URL = 'https://assets.mixkit.co/videos/17469/17469-360.mp4';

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
  <div className="flex flex-col items-start rounded-2xl border border-teal-100/80 bg-white/95 p-4 sm:p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#398f8b]/35 hover:shadow-md">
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

const VideoShowcasePanel = ({ brand, imageSrc, videoSrc = DEFAULT_VIDEO_URL }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="w-full p-4 pb-0 sm:p-6 sm:pb-0 lg:w-[42%] lg:p-6 lg:pr-2">
      <div className="relative h-full w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[360px] overflow-hidden rounded-[1.75rem] rounded-tl-[3.5rem] rounded-br-[3.5rem] sm:rounded-tl-[4.5rem] sm:rounded-br-[4.5rem] bg-[#dff3f1] ring-4 ring-[#e3f4f2] shadow-[0_18px_40px_rgba(20,44,61,0.12)]">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={imageSrc}
          className="h-full w-full object-cover object-center"
        >
          <source src={videoSrc} type="video/mp4" />
          <source src={FALLBACK_VIDEO_URL} type="video/mp4" />
        </video>

        {/* Subtle gradient overlay for badge legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142c3d]/45 via-transparent to-transparent" />

        {/* Live care badge */}
        <div className="absolute bottom-3.5 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#142c3d]/65 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{brand} Care</span>
        </div>

        {/* Play / Pause Toggle */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause showcase video' : 'Play showcase video'}
          className="absolute bottom-3.5 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/90 text-[#246c68] shadow-md backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" strokeWidth={2.4} />
          ) : (
            <Play className="ml-0.5 h-4 w-4" fill="currentColor" strokeWidth={0} />
          )}
        </button>
      </div>
    </div>
  );
};

export const WhyChooseUs = ({
  brand = 'Sehat Buddy',
  imageSrc,
  videoSrc,
  features = DEFAULT_FEATURES,
}) => {
  return (
    <section className="border-y border-teal-100/60 bg-[#f6fbfa] py-10 sm:py-12 md:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-[#dfeeee] bg-gradient-to-br from-[#f2faf9] via-white to-[#f6fbfa] shadow-[0_10px_35px_rgba(20,44,61,0.04)]">
          <div className="flex flex-col lg:flex-row lg:items-stretch">
            <VideoShowcasePanel brand={brand} imageSrc={imageSrc} videoSrc={videoSrc} />

            <div className="flex flex-1 flex-col justify-center px-4 py-7 sm:px-8 sm:py-9 lg:px-8 xl:px-10">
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
