import { useRef, useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Stethoscope } from 'lucide-react';
import { Container } from '../../../components/common/Container';
import { publicService } from '../../../services/publicService';

const NAV_BUTTON_BASE =
  'absolute top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-teal-100 bg-white text-[#183b47] shadow-[0_4px_14px_rgba(20,44,61,0.1)] transition-all hover:border-[#398f8b]/40 hover:text-[#398f8b] disabled:pointer-events-none disabled:opacity-0';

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
      <Icon className="h-4 w-4" strokeWidth={2.2} />
    </button>
  );
};

const DoctorCard = ({ doctor }) => {
  const fullName = `Dr. ${doctor.firstName} ${doctor.lastName}`;
  const speciality = doctor.specialities?.map((s) => s.name).join(', ') || 'General Specialist';
  const city = doctor.locations?.[0]?.city;
  const initials = `${doctor.firstName?.[0] || ''}${doctor.lastName?.[0] || ''}`;

  return (
    <article
      className="
        group
        flex
        h-[176px]
        min-w-0
        flex-none
        basis-[85%]
        snap-start
        items-center
        overflow-hidden
        rounded-2xl
        border
        border-[#e6efef]
        bg-white
        p-3.5
        shadow-[0_4px_20px_rgba(20,44,61,0.03)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#398f8b]/35
        hover:shadow-[0_14px_30px_rgba(20,44,61,0.08)]
        sm:basis-[calc(50%-8px)]
        lg:basis-[calc(33.333%-11px)]
        xl:basis-[calc(25%-12px)]
      "
    >
      <Link
        to={`/doctors/${doctor._id}`}
        className="h-full w-[100px] shrink-0 overflow-hidden rounded-xl bg-[#eef7f6] sm:w-[108px]"
      >
        {doctor.profileImage ? (
          <img
            src={doctor.profileImage}
            alt={fullName}
            loading="lazy"
            width="250"
            height="250"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e3f4f2] to-[#cbe9e6] text-xl font-bold text-[#246c68]">
            {initials}
          </div>
        )}
      </Link>

      <div className="flex h-full min-w-0 flex-1 flex-col justify-between pl-3.5 pr-1 py-0.5">
        <div>
          <Link to={`/doctors/${doctor._id}`} className="block">
            <h3 className="truncate text-[14.5px] font-bold leading-tight text-[#142c3d] transition-colors group-hover:text-[#398f8b]">
              {fullName}
            </h3>
          </Link>

          <p className="mt-1 truncate text-[12px] font-semibold text-[#398f8b]">
            {speciality}
          </p>

          <p className="mt-1 truncate text-[11px] font-medium text-slate-500">
            {doctor.experience} {doctor.experience === 1 ? 'Yr' : 'Yrs'} Experience
          </p>

          {city && (
            <div className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-slate-400">
              <MapPin className="h-3 w-3 shrink-0 text-[#398f8b]" />
              <span className="truncate">{city}</span>
            </div>
          )}
        </div>

        <div className="flex items-end justify-between border-t border-slate-100 pt-2">
          <div className="flex flex-col">
            <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
              Consultation
            </span>
            <span className="text-[14px] font-extrabold text-[#142c3d]">
              ₹{doctor.consultationFee}
            </span>
          </div>

          <Link
            to={`/doctors/${doctor._id}`}
            className="rounded-lg bg-[#eaf6f5] px-3 py-1.5 text-[11.5px] font-bold text-[#246c68] transition-colors hover:bg-[#398f8b] hover:text-white"
          >
            Book
          </Link>
        </div>
      </div>
    </article>
  );
};

export const PopularDoctors = () => {
  const trackRef = useRef(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadDoctors = async () => {
      try {
        const data = await publicService.getDoctors({ limit: 8 });
        if (isMounted) {
          setDoctors(data?.doctors || []);
        }
      } catch (err) {
        console.error('Failed to load popular doctors', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadDoctors();
    return () => {
      isMounted = false;
    };
  }, []);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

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
    <section className="bg-white py-12 md:py-16">
      <Container>
        <div className="mb-8 flex flex-row items-end justify-between gap-4 lg:mb-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#398f8b]">
              Top Specialists
            </span>
            <h2 className="mt-1 text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#142c3d] sm:text-[26px]">
              Popular Doctors
            </h2>
          </div>

          <Link
            to="/doctors"
            className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#398f8b] transition-colors hover:text-[#246c68] sm:text-sm"
          >
            View All Doctors
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex h-[176px] animate-pulse items-center gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
              >
                <div className="h-full w-[104px] shrink-0 rounded-xl bg-slate-200" />
                <div className="flex-1 space-y-2.5">
                  <div className="h-4 w-3/4 rounded bg-slate-200" />
                  <div className="h-3 w-1/2 rounded bg-slate-200" />
                  <div className="h-3 w-2/3 rounded bg-slate-200" />
                  <div className="mt-4 h-7 w-full rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : doctors.length > 0 ? (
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
                gap-4
                overflow-x-auto
                scroll-smooth
                pb-2
                [-ms-overflow-style:none]
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              {doctors.map((doctor) => (
                <DoctorCard key={doctor._id} doctor={doctor} />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/60 py-10 text-center">
            <Stethoscope className="mb-2 h-8 w-8 text-[#398f8b]/60" />
            <p className="text-sm font-medium text-slate-600">
              Doctors are being loaded.{' '}
              <Link to="/doctors" className="font-semibold text-[#398f8b] hover:underline">
                Browse all doctors
              </Link>
            </p>
          </div>
        )}
      </Container>
    </section>
  );
};
