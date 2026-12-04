import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Building2,
  FlaskConical,
  Scissors,
  Users,
  Flower2,
  Baby,
  ArrowRight
} from 'lucide-react';
import { Container } from '../../../components/common/Container';
import { cn } from '../../../utils/cn';

const services = [
  {
    title: 'Find Doctors',
    description: 'Consult expert doctors',
    icon: Stethoscope,
    href: '/doctors',
    color: 'text-teal-600',
    bgColor: 'bg-teal-100',
    cardBg: 'bg-teal-50/50',
    hoverBg: 'group-hover:bg-teal-600 group-hover:text-white',
  },
  {
    title: 'Hospitals',
    description: 'Find best hospitals near you',
    icon: Building2,
    href: '/hospitals',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    cardBg: 'bg-blue-50/50',
    hoverBg: 'group-hover:bg-blue-600 group-hover:text-white',
  },
  {
    title: 'Lab Tests',
    description: 'Book lab tests & health packages',
    icon: FlaskConical,
    href: '/lab-tests',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    cardBg: 'bg-purple-50/50',
    hoverBg: 'group-hover:bg-purple-600 group-hover:text-white',
  },
  {
    title: 'Surgeries',
    description: 'Advanced surgical care',
    icon: Scissors,
    href: '/surgeries',
    color: 'text-rose-500',
    bgColor: 'bg-rose-100',
    cardBg: 'bg-rose-50/50',
    hoverBg: 'group-hover:bg-rose-500 group-hover:text-white',
  },
  {
    title: 'Senior Care',
    description: 'Compassionate care for elders',
    icon: Users,
    href: '/care-services',
    color: 'text-orange-500',
    bgColor: 'bg-orange-100',
    cardBg: 'bg-orange-50/50',
    hoverBg: 'group-hover:bg-orange-500 group-hover:text-white',
  },
  {
    title: 'Women Care',
    description: 'Complete care for women',
    icon: Flower2,
    href: '/care-services',
    color: 'text-pink-600',
    bgColor: 'bg-pink-100',
    cardBg: 'bg-pink-50/50',
    hoverBg: 'group-hover:bg-pink-600 group-hover:text-white',
  },
  {
    title: 'Kid Care',
    description: 'Special care for children',
    icon: Baby,
    href: '/care-services',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    cardBg: 'bg-emerald-50/50',
    hoverBg: 'group-hover:bg-emerald-600 group-hover:text-white',
  },
];

export const TopServices = () => {
  return (
    <section className="bg-white py-12 md:py-16 relative">
      <Container>
        <div className="flex flex-row items-end justify-between mb-8 lg:mb-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#398f8b]">
              Healthcare Services
            </span>
            <h2 className="mt-1 text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#142c3d] sm:text-[26px]">
              Explore Top Services
            </h2>
          </div>
          <Link
            to="/care-services"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#398f8b] hover:text-[#246c68] transition-colors group"
          >
            View All Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3 lg:gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={index}
                to={service.href}
                className={cn(
                  "group flex flex-col items-center text-center p-4 lg:p-4 rounded-2xl border border-slate-100 shadow-[0_8px_20px_rgba(28,63,70,0.03)] hover:shadow-[0_12px_24px_-8px_rgba(28,63,70,0.12)] transition-all duration-300 cursor-pointer hover:-translate-y-1",
                  service.cardBg
                )}
              >
                <div
                  className={cn(
                    'w-14 h-14 rounded-full flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-105',
                    service.bgColor,
                    service.hoverBg
                  )}
                >
                  <Icon className={cn('w-6 h-6 transition-colors duration-300', service.color, 'group-hover:text-white')} strokeWidth={2} />
                </div>
                <h3 className="text-[14px] font-bold text-[#142c3d] mb-1 leading-tight">
                  {service.title}
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  {service.description}
                </p>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
};