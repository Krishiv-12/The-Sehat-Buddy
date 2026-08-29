import { useRef, useState, useCallback, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';

import { Container } from '../../../components/common/Container';

const DEFAULT_DOCTORS = [
  {
    name: 'Dr. Rahul Verma',
    speciality: 'Cardiologist',
    experience: '15+ Years Experience',
    rating: '4.8',
    reviews: '1200+',
    fee: '₹800',
    image:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=250&h=250',
  },
  {
    name: 'Dr. Neha Sharma',
    speciality: 'Gynecologist',
    experience: '10+ Years Experience',
    rating: '4.7',
    reviews: '950+',
    fee: '₹700',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250&h=250',
  },
  {
    name: 'Dr. Amit Singh',
    speciality: 'Orthopedic',
    experience: '12+ Years Experience',
    rating: '4.6',
    reviews: '870+',
    fee: '₹750',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250&h=250',
  },
  {
    name: 'Dr. Pooja Malhotra',
    speciality: 'Pediatrician',
    experience: '8+ Years Experience',
    rating: '4.9',
    reviews: '1100+',
    fee: '₹600',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=250&h=250',
  },
];

const NAV_BUTTON_BASE =
  'absolute top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#edf1f2] bg-white text-[#183b47] shadow-[0_3px_12px_rgba(25,60,70,0.08)] transition-all hover:text-[#398f8b] hover:shadow-[0_5px_16px_rgba(25,60,70,0.12)] disabled:pointer-events-none disabled:opacity-0';

const NavButton = ({ direction, onClick, disabled }) => {
  const isPrev = direction === 'prev';
  const Icon = isPrev ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrev ? 'Previous doctors' : 'Next doctors'}
      className={`${NAV_BUTTON_BASE} ${isPrev ? '-left-3 sm:-left-4' : '-right-3 sm:-right-4'}`}
    >
      <Icon className="h-4 w-4" strokeWidth={2} />
    </button>
  );
};

const DoctorCard = ({ doctor, onBookAppointment }) => (
  <article
    className="
      group
      flex
      h-[165px]
      min-w-0
      flex-none
      basis-[85%]
      snap-start
      items-center
      overflow-hidden
      rounded-2xl
      border
      border-[#e8edef]
      bg-white
      p-3
      transition-all
      duration-300
      hover:-translate-y-1
      hover:border-[#d8e9e8]
      hover:shadow-[0_10px_30px_rgba(28,63,70,0.08)]
      sm:basis-[calc(50%-6px)]
      lg:basis-[calc(25%-9px)]
    "
  >
    <div className="h-full w-[100px] shrink-0 overflow-hidden rounded-xl bg-[#f1f5f5] sm:w-[110px]">
      <img
        src={doctor.image}
        alt={doctor.name}
        loading="lazy"
        width="250"
        height="250"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <div className="flex min-w-0 flex-1 flex-col justify-center h-full px-4 py-1">
      <h3 className="truncate text-[14px] font-bold leading-tight text-[#173744]">
        {doctor.name}
      </h3>

      <p className="mt-1.5 truncate text-[12px] font-semibold text-[#398f8b]">
        {doctor.speciality}
      </p>

      <p className="mt-1 truncate text-[11px] font-medium text-[#78878c]">
        {doctor.experience}
      </p>

      <div
        className="mt-2.5 flex items-center gap-1.5 whitespace-nowrap bg-slate-50 w-fit px-2 py-1 rounded-md"
        aria-label={`Rated ${doctor.rating} out of 5, ${doctor.reviews} reviews`}
      >
        <Star className="h-3 w-3 fill-[#f4c542] text-[#f4c542]" aria-hidden="true" />
        <span className="text-[11px] font-bold text-[#263e47]" aria-hidden="true">
          {doctor.rating}
        </span>
        <span className="truncate text-[10px] font-medium text-[#899499]" aria-hidden="true">
          ({doctor.reviews})
        </span>
      </div>

      <div className="mt-auto flex items-end justify-between pt-2">
        <div className="flex flex-col">
          <span className="text-[9px] font-medium text-slate-400 uppercase tracking-wide">Consultation</span>
          <span className="text-[14px] font-extrabold text-[#1b3039]">{doctor.fee}</span>
        </div>

        <button
          type="button"
          onClick={() => onBookAppointment?.(doctor)}
          className="rounded-lg bg-teal-50 px-3 py-1.5 text-[11px] font-bold text-[#258b86] transition-colors hover:bg-teal-600 hover:text-white"
        >
          Book
        </button>
      </div>
    </div>
  </article>
);

export const PopularDoctors = ({
  doctors = DEFAULT_DOCTORS,
  onBookAppointment,
  onViewAll,
}) => {
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    // Use requestAnimationFrame to prevent layout thrashing on scroll
    window.requestAnimationFrame(() => {
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      setCanScrollPrev(track.scrollLeft > 4);
      setCanScrollNext(track.scrollLeft < maxScrollLeft - 4);
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState, doctors]);

  const scrollByPage = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction === 'next' ? track.clientWidth : -track.clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section className="bg-white py-6 md:py-8">
      <Container>
        <div className="flex flex-row items-center justify-between mb-8 lg:mb-10">
          <h2 className="text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#163a48] sm:text-[24px]">
            Popular Doctors
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#398f8b] hover:text-[#2d7370] transition-colors group"
          >
            View All Doctors
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
          </button>
        </div>

        <div className="relative">
          <NavButton direction="prev" onClick={() => scrollByPage('prev')} disabled={!canScrollPrev} />
          <NavButton direction="next" onClick={() => scrollByPage('next')} disabled={!canScrollNext} />

          <div
            ref={trackRef}
            onScroll={updateScrollState}
            className="
              flex
              snap-x
              snap-mandatory
              gap-3
              overflow-x-auto
              scroll-smooth
              [-ms-overflow-style:none]
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.name} doctor={doctor} onBookAppointment={onBookAppointment} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};