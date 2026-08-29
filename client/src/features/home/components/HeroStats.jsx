import {
  ShieldCheck,
  Stethoscope,
  Clock,
} from 'lucide-react';

export const HeroStats = () => {
  const stats = [
    {
      icon: ShieldCheck,
      topText: 'Trusted by',
      bottomText: '10M+ Users',
    },
    {
      icon: Stethoscope,
      topText: '25,000+',
      bottomText: 'Expert Doctors',
    },
    { 
      icon: Clock,
      topText: 'Quick',
      bottomText: 'Appointments',
    },
  ];

  return (
    <div
      className="
        mt-[38px]
        flex
        flex-wrap
        items-center
        gap-x-[30px]
        gap-y-5
        sm:mt-[40px]
        sm:gap-x-[35px]
      "
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.bottomText}
            className="flex items-center gap-[10px]"
          >
            <Icon
              className="
                h-[29px]
                w-[29px]
                shrink-0
                text-[#398f8b]
                sm:h-[30px]
                sm:w-[30px]
              "
              strokeWidth={1.6}
            />

            <div className="flex flex-col">
              <span className="text-[11px] leading-[1.4] text-[#68747c] sm:text-[12px]">
                {stat.topText}
              </span>

              <span className="text-[12px] font-medium leading-[1.4] text-[#40505b] sm:text-[13px]">
                {stat.bottomText}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
