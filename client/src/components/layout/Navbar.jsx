import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, MapPin } from 'lucide-react';

import { Container } from '../common/Container';
import { Logo } from './Logo';
import { LocationSelector } from './LocationSelector';
import { cn } from '../../utils/cn';

const navigationItems = [
  { label: 'Home', href: '/' },
  { label: 'Find Doctors', href: '/doctors' },
  { label: 'Hospitals', href: '/hospitals' },
  { label: 'Lab Tests', href: '/lab-tests' },
  { label: 'Surgeries', href: '/surgeries' },
  { label: 'Health Content', href: '/health-content' },
  { label: 'Care Services', href: '/services', hasDropdown: true },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileLocationOpen, setIsMobileLocationOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Add shadow once the page scrolls past the header's own height
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 4);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu automatically on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    closeMobileMenu();
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm transition-shadow duration-300',
        isScrolled
          ? 'shadow-[0_2px_12px_rgba(15,23,42,0.06)] border-b border-transparent'
          : 'border-b border-slate-100'
      )}
    >
      <Container className="max-w-[1350px]">
        <div className="flex h-[68px] items-center justify-between gap-3 sm:h-[72px] sm:gap-4 md:gap-6">
          {/* Logo */}
          <div className="min-w-0 shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden flex-1 items-center justify-center gap-4 xl:flex xl:gap-5 2xl:gap-6">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.href;

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className="group flex h-[72px] shrink-0 items-center"
                >
                  {/* Inner wrapper sizes to the text, so the underline hugs it instead of the full navbar height */}
                  <span
                    className={cn(
                      'relative inline-flex items-center gap-1 whitespace-nowrap py-[6px] text-[13.5px] font-medium transition-colors duration-200 2xl:text-[14px]',
                      isActive
                        ? 'text-[#398f8b]'
                        : 'text-[#52606b] group-hover:text-[#398f8b]'
                    )}
                  >
                    {item.label}

                    {item.hasDropdown && (
                      <ChevronDown
                        className={cn(
                          'h-[14px] w-[14px] transition-colors duration-200',
                          isActive
                            ? 'text-[#398f8b]'
                            : 'text-[#8b969d] group-hover:text-[#398f8b]'
                        )}
                        strokeWidth={1.8}
                      />
                    )}

                    {/* Underline sits just under the text/icon, not the navbar edge */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute -bottom-[1px] left-0 h-[2px] w-full origin-center rounded-t-full bg-[#398f8b] transition-transform duration-300 ease-out',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      )}
                    />
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-2.5 xl:flex xl:gap-3">
            <LocationSelector />

            <button
              type="button"
              className="
                whitespace-nowrap
                rounded-[8px]
                bg-[#398f8b]
                px-4
                py-[10px]
                text-[13px]
                font-semibold
                text-white
                shadow-sm
                transition-colors
                duration-200
                hover:bg-[#307c79]
                active:bg-[#2a706d]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#398f8b]
                xl:px-[18px]
              "
            >
              Login / Sign Up
            </button>
          </div>

          {/* Mobile Button */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((previous) => !previous)}
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-lg
              text-[#52606b]
              transition-colors
              hover:bg-slate-50
              active:bg-slate-100
              xl:hidden
            "
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <div
        className={cn(
          'overflow-hidden border-t border-slate-100 bg-white transition-[max-height,opacity] duration-300 ease-in-out xl:hidden',
          isMobileMenuOpen
            ? 'max-h-[85vh] overflow-y-auto opacity-100'
            : 'pointer-events-none max-h-0 opacity-0'
        )}
      >
        <Container>
          <nav className="flex flex-col py-2">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.href;

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeMobileMenu}
                  className={cn(
                    'flex min-h-[48px] items-center justify-between border-b border-slate-50 text-[14px] font-medium transition-colors',
                    isActive
                      ? 'text-[#398f8b]'
                      : 'text-[#52606b] active:text-[#398f8b]'
                  )}
                >
                  <span>{item.label}</span>

                  {item.hasDropdown && (
                    <ChevronDown
                      className="h-4 w-4 text-slate-400"
                      strokeWidth={1.8}
                    />
                  )}
                </Link>
              );
            })}

            {/* Mobile Location */}
            <div className="border-b border-slate-50">
              <button
                type="button"
                aria-expanded={isMobileLocationOpen}
                onClick={() => setIsMobileLocationOpen((previous) => !previous)}
                className="flex w-full items-center gap-2 py-4 text-[13px] font-medium text-[#52606b]"
              >
                <MapPin
                  className="h-[17px] w-[17px] text-[#398f8b]"
                  strokeWidth={1.8}
                />
                <span>Delhi, India</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-slate-400 transition-transform duration-200',
                    isMobileLocationOpen && 'rotate-180'
                  )}
                  strokeWidth={1.8}
                />
              </button>

              {isMobileLocationOpen && (
                <div className="pb-4 pl-[26px] text-[13px] text-[#8b969d]">
                  Tap to change your city (wire this up to your city picker).
                </div>
              )}
            </div>

            {/* Mobile Login */}
            <button
              type="button"
              className="
                mb-2
                mt-1
                w-full
                rounded-[8px]
                bg-[#398f8b]
                px-5
                py-[12px]
                text-[13px]
                font-semibold
                text-white
                transition-colors
                hover:bg-[#307c79]
                active:bg-[#2a706d]
              "
            >
              Login / Sign Up
            </button>
          </nav>
        </Container>
      </div>
    </header>
  );
};