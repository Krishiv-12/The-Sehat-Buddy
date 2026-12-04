import {
  ShieldCheck,
  CalendarDays,
  LockKeyhole,
  MonitorCheck,
  Play,
} from 'lucide-react';
import { Container } from '../../../components/common/Container';

/** Joins conditional class names, skipping falsy values. */
const cx = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_FEATURES = [
  {
    title: 'Verified Healthcare Professionals',
    description: 'All doctors are verified and experienced.',
    icon: ShieldCheck,
  },
  {
    title: 'Easy & Fast Bookings',
    description: 'Book appointments in just a few clicks.',
    icon: CalendarDays,
  },
  {
    title: 'Secure & Reliable',
    description: 'Your data is safe with us.',
    icon: LockKeyhole,
  },
  {
    title: 'Comprehensive Care',
    description: 'All your healthcare needs at one place.',
    icon: MonitorCheck,
  },
];

/**
 * Border between feature cards: a top divider on mobile (stacked),
 * a left divider from `sm` up (row layout) — skipped on the first card.
 */
const getFeatureBorderClass = (isFirst) =>
  isFirst ? '' : 'border-t border-[#dce9e8] sm:border-l sm:border-t-0';

const FeatureCard = ({ icon: Icon, title, description, isFirst }) => (
  <div
    className={cx(
      'flex h-full flex-col items-center px-5 text-center lg:px-4 xl:px-5',
      getFeatureBorderClass(isFirst)
    )}
  >
    <div className="mb-4 flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#e1f4f2] text-[#168c87]">
      <Icon className="h-[25px] w-[25px]" strokeWidth={1.7} />
    </div>

    <h3 className="max-w-[200px] text-[20px] font-bold leading-[1] text-[#173b49] sm:text-[12px] xl:text-[13px]"> 
      {title}
    </h3>

    <p className="mt-2 max-w-[145px] text-[12px] font-medium leading-[1.55] text-[#71858c] sm:text-[9.5px] xl:text-[10px]">
      {description}
    </p>
  </div>
);

const PlayButton = ({ brand, videoLabel, onClick }) => (
  <div className="absolute right-[8%] top-[36%] z-20 flex flex-col items-center sm:right-[10%] lg:right-[8%] lg:top-[34%]">
    {/* Outer rings */}
    <div className="absolute h-[76px] w-[76px] rounded-full border border-white/30" aria-hidden="true" />
    <div className="absolute h-[62px] w-[62px] rounded-full border border-white/40" aria-hidden="true" />

    <button
      type="button"
      onClick={onClick}
      aria-label={`Watch how ${brand} works`}
      className="relative z-10 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white text-[#269c98] shadow-[0_6px_20px_rgba(26,102,100,0.16)] transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_25px_rgba(26,102,100,0.25)]"
    >
      <Play className="ml-0.5 h-[17px] w-[17px]" fill="currentColor" strokeWidth={0} />
    </button>

    <p className="mt-5 w-[105px] text-center text-[10px] leading-[1.45] text-[#173c4a] sm:text-[11px]">
      {videoLabel ?? (
        <>
          Watch how
          <br />
          <span className="font-bold">{brand}</span>
          <br />
          works for you
        </>
      )}
    </p>
  </div>
);

const VisualPanel = ({ brand, imageSrc, videoLabel, onWatchVideo }) => (
  <div className="relative h-[310px] w-full overflow-hidden sm:h-[340px] lg:h-auto lg:w-[38%] lg:min-w-[380px]">
    <div className="absolute inset-0 bg-[#eff9f8]" aria-hidden="true" />

    {/* Main organic teal shape */}
    <div
      className="absolute -left-[18%] bottom-[-8%] h-[88%] w-[108%] rotate-[-3deg] rounded-[42%_58%_48%_52%/55%_48%_52%_45%] bg-[#bfe9e5]"
      aria-hidden="true"
    />

    {/* Soft inner organic shape */}
    <div
      className="absolute -left-[10%] bottom-[-3%] h-[78%] w-[94%] rotate-[-2deg] rounded-[48%_52%_50%_50%/58%_44%_56%_42%] bg-[#ccefeb]"
      aria-hidden="true"
    />

    {/* Very subtle highlight */}
    <div
      className="absolute left-[8%] top-[18%] h-[170px] w-[170px] rounded-full bg-white/20 blur-3xl"
      aria-hidden="true"
    />

    {imageSrc && (
      <img
        src={imageSrc}
        alt={`${brand} doctor using a tablet`}
        loading="lazy"
        className="absolute bottom-0 left-[3%] z-10 h-[94%] w-auto max-w-none object-contain object-bottom sm:left-[5%] lg:left-[2%]"
      />
    )}

    <PlayButton brand={brand} videoLabel={videoLabel} onClick={onWatchVideo} />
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
    <section className="border-y border-teal-100/60 bg-[#f6fbfa] py-12 md:py-10">
      <Container>
        <div className="relative overflow-hidden rounded-[22px] border border-[#eaf2f2] bg-[#f5fbfb] shadow-[0_8px_30px_rgba(31,93,94,0.04)]">
          <div className="flex flex-col lg:min-h-[310px] lg:flex-row">
            <VisualPanel
              brand={brand}
              imageSrc={imageSrc}
              videoLabel={videoLabel}
              onWatchVideo={onWatchVideo}
            />

            <div className="flex flex-1 flex-col justify-center px-5 py-8 sm:px-8 sm:py-9 lg:px-8 lg:py-9 xl:px-10">
              <h2 className="mb-7 text-center text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#163a48] sm:text-[24px] lg:text-left lg:text-[23px] xl:text-[25px]">
                Why Choose The {brand}?
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-y-6 sm:gap-y-8">
                {features.map((feature, index) => (
                  <FeatureCard key={feature.title} {...feature} isFirst={index === 0} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};