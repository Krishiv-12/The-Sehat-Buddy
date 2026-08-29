import { CalendarDays } from 'lucide-react';

export const AppointmentCard = () => {
  return (
    <div className="w-[214px] rounded-[14px] bg-white p-[18px] shadow-[0_8px_30px_rgba(25,70,75,0.15)]">
      <div className="flex items-start gap-[10px]">
        {/* Icon */}
        <div className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-[7px] bg-[#eef9f8]">
          <CalendarDays
            className="h-[21px] w-[21px] text-[#398f8b]"
            strokeWidth={1.8}
          />
        </div>

        {/* Text */}
        <div className="pt-[1px]">
          <p className="text-[12px] font-semibold leading-[1.3] text-[#263a46]">
            Book Appointment
          </p>
          <p className="mt-[3px] text-[10px] leading-[1.3] text-[#7b858d]">
            in just a few clicks
          </p>
        </div>
      </div>

      {/* Button */}
      <button
        type="button"
        className="mt-[14px] h-[38px] w-full rounded-[7px] bg-[#398f8b] text-[11px] font-semibold text-white transition-colors duration-200 hover:bg-[#307c79]"
      >
        Book Now
      </button>
    </div>
  );
};