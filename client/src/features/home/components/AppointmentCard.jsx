import { Link } from 'react-router-dom';
import { CalendarDays } from 'lucide-react';

export const AppointmentCard = () => {
  return (
    <div className="w-[220px] rounded-2xl border border-teal-100/80 bg-white/95 p-4 shadow-[0_12px_35px_rgba(20,44,61,0.14)] backdrop-blur-md">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf6f5]">
          <CalendarDays className="h-5 w-5 text-[#398f8b]" strokeWidth={1.9} />
        </div>

        <div className="min-w-0">
          <p className="text-[12.5px] font-bold leading-snug text-[#142c3d]">
            Book Appointment
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
            In just a few clicks
          </p>
        </div>
      </div>

      <Link
        to="/doctors"
        className="mt-3.5 flex h-9 w-full items-center justify-center rounded-xl bg-[#398f8b] text-[12px] font-semibold text-white transition-colors duration-200 hover:bg-[#2d7673]"
      >
        Book Now
      </Link>
    </div>
  );
};
