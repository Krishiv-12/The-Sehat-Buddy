import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Building2 } from 'lucide-react';
import { HeroStats } from './HeroStats';
import { AppointmentCard } from './AppointmentCard';
import heroFamily from '../../../assets/images/hero-family.webp';

export const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#f2faf9] via-[#f8fcfc] to-white pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-24">
      {/* Decorative soft radial glows */}
      <div className="pointer-events-none absolute -right-[10%] -top-[10%] h-[420px] w-[420px] rounded-full bg-[#cceee9]/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-[8%] top-[20%] h-[300px] w-[300px] rounded-full bg-teal-100/40 blur-3xl" />

      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          {/* ================= LEFT CONTENT ================= */}
          <div className="relative z-10 flex w-full flex-col items-center text-center lg:w-[52%] lg:items-start lg:text-left">
            {/* Pill Badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/90 px-3.5 py-1.5 shadow-sm sm:mb-5">
              <span className="h-2 w-2 rounded-full bg-[#398f8b] animate-pulse" />
              <span className="text-[11.5px] font-semibold tracking-wide text-[#246c68] sm:text-[12.5px]">
                Your Health Partner, Every Step of the Way
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-2xl text-[28px] font-extrabold leading-[1.18] tracking-tight text-[#142c3d] sm:text-[38px] md:text-[44px] lg:text-[46px] xl:text-[52px]">
              Find Doctors, Book Appointments &amp; Care for{' '}
              <span className="bg-gradient-to-r from-[#398f8b] to-[#236966] bg-clip-text text-transparent">
                Your Health
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-xl text-[14.5px] leading-[1.7] text-slate-600 sm:text-[16px]">
              The Sehat Buddy is your one-stop platform to consult verified doctors,
              book lab tests, explore hospitals, and schedule trusted healthcare services — anytime, anywhere.
            </p>

            {/* Primary Action CTAs */}
            <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                to="/doctors"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#398f8b] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-teal-900/10 transition-all hover:-translate-y-0.5 hover:bg-[#2d7673]"
              >
                Find a Doctor
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/hospitals"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-200 bg-white px-6 py-3 text-sm font-semibold text-[#163a48] shadow-sm transition-all hover:border-[#398f8b]/40 hover:bg-[#f4fbfa]"
              >
                <Building2 className="h-4 w-4 text-[#398f8b]" />
                Explore Hospitals
              </Link>
            </div>

            {/* Stats */}
            <div className="w-full">
              <HeroStats />
            </div>
          </div>

          {/* ================= RIGHT IMAGE & FLOATING CARD ================= */}
          <div className="relative z-10 w-full max-w-[520px] lg:w-[46%] lg:max-w-[560px]">
            <div className="relative">
              {/* Soft frame behind the photo */}
              <div className="pointer-events-none absolute -inset-3 sm:-inset-5 -z-10 rounded-[2rem] bg-gradient-to-br from-teal-100/60 to-white" />

              {/* Dot-grid texture (desktop) */}
              <div
                className="pointer-events-none absolute -left-6 -top-8 -z-10 hidden h-24 w-24 lg:block"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, #8ecdc8 1.5px, transparent 1.5px)',
                  backgroundSize: '14px 14px',
                }}
              />

              <ShieldCheck
                className="pointer-events-none absolute -right-8 top-1/2 -z-10 hidden h-56 w-56 -translate-y-1/2 text-teal-500/[0.06] lg:block"
                strokeWidth={1}
              />

              <div className="group relative aspect-[16/11] sm:aspect-[4/3.2] w-full overflow-hidden rounded-3xl shadow-xl shadow-teal-900/10 border border-white">
                <img
                  src={heroFamily}
                  alt="Happy family with healthcare support"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142c3d]/15 via-transparent to-transparent" />
              </div>

              {/* Floating Appointment Card — neatly inside bounds on desktop */}
              <div className="hidden lg:block absolute right-4 bottom-4 z-20">
                <AppointmentCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
