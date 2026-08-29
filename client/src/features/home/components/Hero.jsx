import { ShieldCheck } from 'lucide-react';
import { HeroStats } from './HeroStats';
import { AppointmentCard } from './AppointmentCard';
import heroFamily from '../../../assets/images/hero-family.webp';

export const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-8 pb-12 md:pt-12 md:pb-16 lg:pt-16 lg:pb-20">
      {/* Soft radial wash behind everything */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-50/60 via-white to-white" />

      {/* Decorative blob — desktop only, sits behind the image column */}
      <div className="pointer-events-none absolute -right-[8%] -top-[8%] -z-10 hidden h-[60%] w-[55%] rounded-bl-full rounded-tr-full bg-gradient-to-br from-[#eef9f8] to-[#dcf2ef] opacity-70 blur-3xl lg:block" />

      <div className="mx-auto w-full max-w-[1300px] px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          {/* ================= LEFT CONTENT ================= */}
          <div className="relative z-10 flex w-full flex-col lg:w-[50%] xl:w-[48%]">
            {/* Badge */}
            <div className="mb-5 inline-flex w-fit items-center rounded-full bg-teal-50 px-4 py-1.5 sm:mb-6">
              <span className="text-[12px] font-semibold text-[#2f7a77] sm:text-[13px]">
                Your Health Partner, Every Step of the Way
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-[32px] font-bold leading-[1.18] tracking-tight text-[#142c3d] sm:text-[42px] lg:text-[46px] xl:text-[54px]">
              Find Doctors, Book Appointments &amp; Take Care of{' '}
              <span className="text-[#398b88]">
                Your Health
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-slate-500 sm:text-[17px]">
              The Sehat Buddy is your one-stop platform to consult doctors,
              book tests, surgeries and explore trusted healthcare services –
              anytime, anywhere.
            </p>

            {/* Stats */}
            <div>
              <HeroStats />
            </div>

            {/* Search bar goes here — handled in the next pass */}
          </div>

          {/* ================= RIGHT IMAGE & CARD (desktop only) ================= */}
          {/* Hidden below lg: the photo + floating card don't have room to breathe on
              phones/tablets, so the left column just takes the full width instead. */}
          <div className="relative z-10 hidden w-full lg:flex lg:w-[50%] lg:justify-end xl:w-[52%]">
            <div className="relative w-full max-w-[560px]">
              {/* Soft frame behind the photo */}
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-teal-50 to-white" />

              {/* Dot-grid texture, peeking out past the top-left corner of the photo */}
              <div
                className="pointer-events-none absolute -left-8 -top-10 -z-10 h-28 w-28"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, #a7d9d5 1.5px, transparent 1.5px)',
                  backgroundSize: '14px 14px',
                }}
              />

              {/* Dot-grid texture, peeking out past the bottom-right corner */}
              <div
                className="pointer-events-none absolute -bottom-10 -right-10 -z-10 h-32 w-32"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, #a7d9d5 1.5px, transparent 1.5px)',
                  backgroundSize: '14px 14px',
                }}
              />

              {/* Large faint watermark icon for extra depth */}
              <ShieldCheck
                className="pointer-events-none absolute -right-10 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 text-teal-500/[0.07]"
                strokeWidth={1}
              />

              <div className="group relative aspect-[4/3.3] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-teal-900/10">
                <img
                  src={heroFamily}
                  alt="Happy family"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

              </div>

              {/* Appointment card overlaps the right edge of the photo, lower third */}
              <div className="absolute right-[-40px] top-[80%] -translate-y-1/2">
                <AppointmentCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};