import { MapPin, ChevronDown } from 'lucide-react';

export const LocationSelector = () => {
  return (
    <button
      type="button"
      className="
        hidden
        items-center
        gap-2
        rounded-[8px]
        border
        border-slate-200
        px-3
        py-[9px]
        text-[13px]
        font-medium
        text-[#52606b]
        transition-colors
        duration-200
        hover:border-[#398f8b]/40
        hover:bg-slate-50/60
        lg:flex
      " 
    >
      <MapPin className="h-[16px] w-[16px] text-[#398f8b]" strokeWidth={1.8} />
      <span className="whitespace-nowrap">Bengaluru, India</span>
      <ChevronDown className="h-[14px] w-[14px] text-[#8b969d]" strokeWidth={1.8} />
    </button>
  );
};
