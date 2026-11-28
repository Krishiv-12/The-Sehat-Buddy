import { Link } from 'react-router-dom';
import {
  Mail,
  MessageCircle,
  Hash,
  Camera,
  Briefcase,
  HeartPulse,
  Send,
  ShieldCheck,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { Container } from '../common/Container';
import { Logo } from './Logo';

// Dark-teal footer, deliberately in the same hue family as the app's
// brand teal (logo, "Book Now" CTA, service icons) rather than an
// unrelated navy — it should read as one design system, not a bolt-on.

const quickLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Find Doctors', to: '/doctors' },
  { label: 'Hospitals', to: '/hospitals' },
  { label: 'Lab Tests', to: '/lab-tests' },
  { label: 'Contact Us', to: '/contact' },
];

const serviceLinks = [
  { label: 'Surgeries', to: '/surgeries' },
  { label: 'Care Services (Coming Soon)', to: '/care-services' },
  { label: 'Senior Care', to: '/care-services' },
  { label: 'Women & Kid Care', to: '/care-services' },
];

const socials = [
  { icon: MessageCircle, label: 'Chat with us', href: '#' },
  { icon: Hash, label: 'Follow us on Twitter', href: '#' },
  { icon: Camera, label: 'Follow us on Instagram', href: '#' },
  { icon: Briefcase, label: 'Follow us on LinkedIn', href: '#' },
];

const trustMarks = [
  { icon: ShieldCheck, label: 'Verified & licensed doctors' },
  { icon: Clock, label: '24/7 patient support' },
];

const FooterHeading = ({ children }) => (
  <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-300/70 mb-4">
    {children}
  </h4>
);

const FooterLink = ({ to, children }) => (
  <Link
    to={to}
    className="group inline-flex items-center gap-1.5 text-[13.5px] text-teal-50/60 font-medium transition-colors hover:text-white"
  >
    <span className="relative">
      {children}
      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-teal-300 transition-all duration-300 group-hover:w-full" />
    </span>
  </Link>
);

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#062b28] pt-6 pb-6">

      <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] -translate-y-1/2 translate-x-1/3 rounded-full bg-teal-400/[0.08] blur-[110px]" />

      <Container>
        {/* Trust strip */}
        <div className="relative z-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-white/[0.08] pb-4">
          {trustMarks.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-teal-50/60">
              <Icon className="h-3.5 w-3.5 text-teal-300" strokeWidth={2} />
              <span className="text-[12px] font-medium tracking-wide">{label}</span>
            </div>
          ))}
        </div>
 
        <div className="relative z-10 grid grid-cols-1 gap-10 py-6 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col pr-4 lg:col-span-4">
            <div className="mb-4 w-fit">
              <Logo variant="light" />
            </div>
            <p className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-teal-300/20 bg-teal-300/[0.08] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-teal-200">
              <HeartPulse className="h-3 w-3" strokeWidth={2.5} />
              Trusted Healthcare Partner
            </p>
            <p className="mb-6 max-w-sm text-[13.5px] font-medium leading-relaxed text-teal-50/55">
              Book appointments, explore services, and take control of your
              health journey — anytime, anywhere.
            </p>
            <div className="flex items-center gap-2.5">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-teal-50/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300/30 hover:bg-teal-400 hover:text-[#062b28] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                >
                  <Icon className="h-4 w-4" strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:pl-4">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="flex flex-col gap-3">
              {quickLinks.map(({ label, to }) => (
                <li key={to}>
                  <FooterLink to={to}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <FooterHeading>Services</FooterHeading>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map(({ label, to }) => (
                <li key={to}>
                  <FooterLink to={to}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <div className="relative h-fit overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5">
              <div className="relative z-10">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-md bg-teal-300/10 px-2.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                  <span className="text-[9px] font-bold uppercase tracking-wider text-teal-200">
                    Weekly Newsletter
                  </span>
                </div>

                <h4 className="mb-1 text-[16.5px] font-bold leading-tight text-white">
                  Stay updated with health tips
                </h4>
                <p className="mb-4 text-[12px] font-medium text-teal-50/55">
                  Get premium health insights in your inbox.
                </p>

                <form
                  className="relative flex flex-col gap-2 sm:flex-row"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      placeholder="Enter email address"
                      className="w-full rounded-lg border border-transparent bg-white py-2.5 pl-10 pr-3 text-[13px] font-medium text-[#0a1f1c] outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-2 focus:ring-teal-300/40"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-teal-500 px-4 py-2.5 text-[13px] font-bold text-[#062b28] transition-colors hover:bg-teal-400"
                  >
                    Subscribe
                    <Send
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1"
                      strokeWidth={2.5}
                    />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-5 md:flex-row">
          <p className="text-[12.5px] font-medium text-teal-50/45">
            © {new Date().getFullYear()} The Sehat Buddy. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="text-[12.5px] font-medium text-teal-50/45 transition-colors hover:text-teal-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-[12.5px] font-medium text-teal-50/45 transition-colors hover:text-teal-300"
            >
              Terms of Service
            </Link>
            <a
              href="#top"
              className="group flex items-center gap-1 text-[12.5px] font-medium text-teal-50/45 transition-colors hover:text-teal-300"
            >
              Back to top
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};