import { ShieldCheck, Stethoscope, Clock } from 'lucide-react';

export const HeroStats = () => {
  const stats = [
    {
      icon: ShieldCheck,
      value: '10M+',
      label: 'Trusted Users',
    },
    {
      icon: Stethoscope,
      value: '25,000+',
      label: 'Expert Doctors',
    },
    {
      icon: Clock,
      value: '24/7',
      label: 'Quick Bookings',
    },
  ];

  return (
    <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4 rounded-2xl border border-teal-100/80 bg-white/80 p-3 sm:p-4 shadow-sm backdrop-blur-sm max-w-xl mx-auto lg:mx-0">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className={`flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-1.5 sm:gap-2.5 text-center sm:text-left ${
              idx !== 0 ? 'border-l border-teal-100 pl-2 sm:pl-4' : ''
            }`}
          >
            <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf6f5] text-[#398f8b]">
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
            </div>

            <div className="flex flex-col min-w-0">
              <span className="text-[13px] sm:text-[15px] font-bold leading-tight text-[#142c3d]">
                {stat.value}
              </span>
              <span className="text-[10.5px] sm:text-[12px] font-medium leading-tight text-slate-500 truncate">
                {stat.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
