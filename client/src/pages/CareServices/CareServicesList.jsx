import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Sparkles,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  Stethoscope,
  Bell,
  Mail,
  HeartHandshake,
  Baby,
  Activity,
  Building2,
  FlaskConical,
  Syringe,
  Check
} from 'lucide-react';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';

export default function CareServicesList() {
  useSEO({
    title: 'Care Services (Coming Soon) | Sehat Buddy',
    description: 'Professional in-home healthcare, nursing, physiotherapy, and senior care services coming soon to your city on Sehat Buddy.',
  });

  const [contactInput, setContactInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setIsSubscribed(true);
      setSubmitting(false);
    }, 600);
  };

  const upcomingServices = [
    {
      icon: HeartPulse,
      title: '24/7 Home Nursing',
      badge: '12h / 24h Shifts',
      description:
        'Certified GNM & B.Sc nurses for IV drip administration, injections, catheter care, wound dressing, and continuous vitals monitoring in the comfort of home.',
      color: 'text-teal-600',
      bg: 'bg-teal-50',
      border: 'border-teal-100',
    },
    {
      icon: HeartHandshake,
      title: 'Senior & Elder Care',
      badge: 'Daily & Monthly',
      description:
        'Dedicated and compassionate caregivers assisting elderly family members with daily mobility, personal hygiene, timely medications, and warm companionship.',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-100',
    },
    {
      icon: Activity,
      title: 'In-Home Physiotherapy',
      badge: 'Per Session',
      description:
        'Licensed physiotherapists visiting your home for post-stroke rehabilitation, orthopedic surgery recovery, arthritis, and chronic back & joint pain relief.',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
    },
    {
      icon: ShieldCheck,
      title: 'Post-Surgical Care',
      badge: 'Clinical Protocols',
      description:
        'Sterile wound dressing, suture removal, surgical drain management, and physician coordination to ensure a smooth, infection-free hospital discharge recovery.',
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      border: 'border-indigo-100',
    },
    {
      icon: Baby,
      title: 'Mother & Baby Care',
      badge: 'Trained Specialists',
      description:
        'Specialized postnatal support for new mothers including breastfeeding guidance, maternal recovery care, baby massage, and newborn hygiene monitoring.',
      color: 'text-rose-600',
      bg: 'bg-rose-50',
      border: 'border-rose-100',
    },
    {
      icon: Stethoscope,
      title: 'Medical Equipment at Home',
      badge: 'Doorstep Setup',
      description:
        'Convenient doorstep delivery, installation, and demonstration of hospital beds, oxygen concentrators, CPAP/BiPAP machines, and mobility aids.',
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-100',
    },
  ];

  const trustPillars = [
    {
      title: '100% Background-Verified',
      desc: 'Rigorous police verification & identity check for all attendants and nurses.',
    },
    {
      title: 'Hospital-Trained Staff',
      desc: 'All caregivers hold certified credentials and BLS (Basic Life Support) training.',
    },
    {
      title: 'Dedicated Care Manager',
      desc: 'A clinical manager assigned to supervise your patient’s daily health chart.',
    },
    {
      title: 'Flexible & Transparent',
      desc: 'Zero lock-in contracts. Switch or pause services anytime with fair daily rates.',
    },
  ];

  const liveFeatures = [
    {
      title: 'Find Top Doctors',
      desc: 'Consult experienced specialists across 30+ medical departments.',
      icon: Stethoscope,
      href: '/doctors',
      cta: 'Book Doctor',
    },
    {
      title: 'Certified Hospitals',
      desc: 'Explore multispeciality hospitals, 24x7 emergency & modern ICU facilities.',
      icon: Building2,
      href: '/hospitals',
      cta: 'View Hospitals',
    },
    {
      title: 'Diagnostic Lab Tests',
      desc: 'Book pathology blood tests & health checkup packages with home collection.',
      icon: FlaskConical,
      href: '/lab-tests',
      cta: 'Book Lab Test',
    },
    {
      title: 'Surgeries & Procedures',
      desc: 'Explore standard surgical procedures, transparent costs & free consultation.',
      icon: Syringe,
      href: '/surgeries',
      cta: 'Explore Surgeries',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/70 pb-20 pt-6">
      <Container className="max-w-[1140px] space-y-12">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-[#398f8b]"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200/80 bg-teal-50 px-3 py-1 text-xs font-semibold text-[#246c68]">
            <Clock className="h-3.5 w-3.5 text-[#398f8b]" />
            Feature In Progress
          </span>
        </div>

        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-[0_10px_35px_rgba(15,23,42,0.04)] sm:p-12 md:p-16">
          {/* Subtle Background Glow Accent */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl"></div>
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl"></div>

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-gradient-to-r from-teal-50 to-emerald-50 px-4 py-1.5 text-xs font-bold tracking-wide text-[#236864] shadow-sm">
              <Sparkles className="h-4 w-4 text-[#398f8b] animate-pulse" />
              <span>CARE SERVICES • COMING SOON</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              Quality Hospital-Grade Care,{' '}
              <span className="text-[#398f8b]">Delivered to Your Home</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              We are actively setting up verified home nursing, elderly care companions, licensed in-home
              physiotherapists, and post-surgery care experts in your city. This feature is launching soon!
            </p>

            {/* Notification / Early Access Form */}
            <div className="mt-8 max-w-lg mx-auto">
              {isSubscribed ? (
                <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-6 py-4 text-emerald-800 shadow-sm animate-fade-in">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold">
                    You're on the early access list! We will notify you the moment services launch.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your email or phone number"
                      value={contactInput}
                      onChange={(e) => setContactInput(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#398f8b] focus:ring-2 focus:ring-[#398f8b]/20"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#398f8b] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#307c79] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2 disabled:opacity-70"
                  >
                    <Bell className="h-4 w-4" />
                    {submitting ? 'Adding...' : 'Notify Me When Live'}
                  </button>
                </form>
              )}
              <p className="mt-2 text-xs text-slate-400">
                Zero spam. Receive an exclusive launch discount and priority booking slot.
              </p>
            </div>
          </div>
        </div>

        {/* What We Are Preparing: Planned Services Grid */}
        <div>
          <div className="mb-8 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#398f8b]">Upcoming Offerings</span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Services We Are Bringing to Your Doorstep
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Here is a preview of the dedicated home care assistance you will be able to book on Sehat Buddy:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${service.bg} ${service.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#398f8b] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-4 text-xs font-semibold text-[#398f8b]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Launching Soon
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trust & Quality Standard */}
        <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50/70 via-white to-emerald-50/60 p-8 sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
              The Sehat Buddy Standard of Patient Care
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Every home care professional will undergo rigorous background checks and clinical vetting before entering your home.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((pillar, i) => (
              <div key={i} className="rounded-xl border border-white/80 bg-white/80 p-5 shadow-sm">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#398f8b]/10 text-[#398f8b] mb-3">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">{pillar.title}</h4>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Meanwhile, Explore Live Features */}
        <div>
          <div className="mb-6 text-center sm:text-left">
            <h3 className="text-xl font-bold text-slate-900">
              Meanwhile, Check Out Our Available Services
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Need medical care right now? These Sehat Buddy services are 100% live and ready:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {liveFeatures.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <Link
                  key={i}
                  to={feat.href}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-[#398f8b]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-[#398f8b] group-hover:bg-[#398f8b] group-hover:text-white transition-colors mb-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-[#398f8b] transition-colors">
                      {feat.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#398f8b]">
                    <span>{feat.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </div>
  );
}
