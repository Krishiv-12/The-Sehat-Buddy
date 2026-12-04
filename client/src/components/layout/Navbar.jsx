import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, User, LogOut, ShieldCheck, FileText, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

import { Container } from '../common/Container';
import { Logo } from './Logo';
import { LocationSelector } from './LocationSelector';
import { cn } from '../../utils/cn';

const navigationItems = [
  { label: 'Find Doctors', href: '/doctors' },
  { label: 'Hospitals', href: '/hospitals' },
  { label: 'Lab Tests', href: '/lab-tests' },
  { label: 'Surgeries', href: '/surgeries' },
  { label: 'Health Content', href: '/health-content' },
];

const MOBILE_CITIES = ['New Delhi', 'Bangalore', 'Mumbai', 'Hyderabad', 'Chennai'];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Performance: only update state when crossing the scroll threshold
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 10;
          setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    closeMobileMenu();
    setIsProfileMenuOpen(false);
  }, [location.pathname]);

  // Close profile dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsProfileMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U';

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-t-2 border-t-[#398f8b] transition-shadow duration-300',
        isScrolled
          ? 'border-b border-teal-100/90 bg-white/95 shadow-[0_8px_30px_rgba(20,44,61,0.07)] backdrop-blur-md'
          : 'border-b border-teal-100/50 bg-white/90 backdrop-blur-sm'
      )}
    >
      <Container className="max-w-[1350px]">
        <div className="flex h-[64px] items-center justify-between gap-3 sm:h-[68px] md:gap-6">
          {/* Logo */}
          <div className="min-w-0 shrink-0 transition-transform duration-200 hover:scale-[1.02]">
            <Logo />
          </div>

          {/* Desktop Navigation — Segmented Pill Bar */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center justify-center gap-0.5 rounded-full border border-slate-200/70 bg-slate-100/75 p-1 lg:flex xl:gap-1"
          >
            {navigationItems.map((item) => {
              const isActive =
                location.pathname === item.href ||
                (item.href !== '/' && location.pathname.startsWith(item.href));

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={cn(
                    'whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-200 xl:px-4 xl:text-[13.5px]',
                    isActive
                      ? 'bg-white text-[#246c68] shadow-sm ring-1 ring-teal-100'
                      : 'text-[#163a48]/75 hover:bg-white/60 hover:text-[#398f8b]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <LocationSelector />

            {isAuthenticated ? (
              <div ref={profileRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                  aria-expanded={isProfileMenuOpen}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3 text-[13px] font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#398f8b]',
                    isProfileMenuOpen
                      ? 'border-[#398f8b]/50 bg-[#eaf6f5] text-[#163a48]'
                      : 'border-teal-200/80 bg-[#f4fbfa] text-[#163a48] hover:border-[#398f8b]/40 hover:bg-[#eaf6f5]'
                  )}
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#398f8b] to-[#246c68] text-xs font-bold text-white shadow-sm">
                    {userInitial}
                  </div>
                  <span className="hidden xl:block">{user?.name?.split(' ')[0] || 'Profile'}</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-[#398f8b] transition-transform duration-200',
                      isProfileMenuOpen && 'rotate-180'
                    )}
                  />
                </button>

                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-teal-100/80 bg-white p-1.5 shadow-xl shadow-teal-900/10 animate-in fade-in zoom-in-95 duration-150 focus:outline-none">
                    <div className="mb-1 border-b border-slate-100 px-3 py-2">
                      <p className="truncate text-xs font-bold text-[#142c3d]">
                        {user?.name || 'User'}
                      </p>
                      <p className="truncate text-[11px] text-slate-400">
                        {user?.email || user?.mobile}
                      </p>
                    </div>

                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#163a48] transition-colors hover:bg-teal-50/70 hover:text-[#398f8b]"
                      onClick={() => setIsProfileMenuOpen(false)}
                    >
                      <User className="h-4 w-4 text-[#398f8b]" />
                      My Profile
                    </Link>
                    <Link
                      to="/my-requests"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#163a48] transition-colors hover:bg-teal-50/70 hover:text-[#398f8b]"
                      onClick={() => setIsProfileMenuOpen(false)}
                    >
                      <FileText className="h-4 w-4 text-[#398f8b]" />
                      My Requests
                    </Link>
                    {user?.role === 'SUPER_ADMIN' && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#246c68] transition-colors hover:bg-teal-50/70"
                        onClick={() => setIsProfileMenuOpen(false)}
                      >
                        <ShieldCheck className="h-4 w-4 text-[#398f8b]" />
                        Admin Dashboard
                      </Link>
                    )}
                    <div className="my-1 border-t border-slate-100" />
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="
                  whitespace-nowrap
                  rounded-full
                  bg-[#398f8b]
                  px-5
                  py-2
                  text-[13px]
                  font-semibold
                  text-white
                  shadow-sm
                  shadow-teal-900/15
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-[#2d7673]
                  hover:shadow-md
                  active:translate-y-0
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#398f8b]
                "
              >
                Login / Sign Up
              </Link>
            )}
          </div>

          {/* Mobile & Tablet Right Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            {isAuthenticated ? (
              <Link
                to="/profile"
                aria-label="My Profile"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#398f8b] to-[#246c68] text-xs font-bold text-white shadow-sm sm:w-auto sm:gap-2 sm:px-3"
              >
                <span>{userInitial}</span>
                <span className="hidden sm:inline text-[12.5px] font-semibold">
                  {user?.name?.split(' ')[0] || 'Profile'}
                </span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#398f8b] px-4 py-1.5 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#2d7673]"
              >
                Login
              </Link>
            )}

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((previous) => !previous)}
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-xl
                border
                border-teal-100
                bg-[#f4fbfa]
                text-[#163a48]
                transition-transform
                duration-200
                active:scale-95
              "
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5 text-[#398f8b] transition-transform duration-200 rotate-90" />
              ) : (
                <Menu className="h-5 w-5 transition-transform duration-200" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Smooth GPU-Friendly Mobile & Tablet Drawer */}
      <div
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden',
          isMobileMenuOpen
            ? 'grid-rows-[1fr] opacity-100 border-t border-teal-100/80 bg-white/98 shadow-lg'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        )}
      >
        <div className="overflow-hidden">
          <Container className="py-3.5 space-y-3">
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navigationItems.map((item, idx) => {
                const isActive =
                  location.pathname === item.href ||
                  (item.href !== '/' && location.pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={closeMobileMenu}
                    className={cn(
                      'flex items-center justify-center sm:justify-start rounded-xl px-3 py-2.5 text-[13.5px] font-semibold transition-colors',
                      idx === navigationItems.length - 1 && 'col-span-2 sm:col-span-1',
                      isActive
                        ? 'bg-[#eaf6f5] text-[#246c68] ring-1 ring-teal-100'
                        : 'bg-slate-50/80 text-[#163a48]/85 hover:bg-teal-50/60 active:text-[#398f8b]'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Quick City Filter Pills for Mobile & Tablet */}
            <div className="border-t border-slate-100 pt-2.5">
              <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#398f8b]" />
                <span>Quick City</span>
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {MOBILE_CITIES.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      navigate(`/doctors?city=${encodeURIComponent(city)}`);
                    }}
                    className="shrink-0 rounded-full border border-teal-100 bg-[#f4fbfa] px-3 py-1 text-xs font-medium text-[#246c68] transition-colors hover:bg-[#eaf6f5]"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3">
              {isAuthenticated ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/profile"
                      onClick={closeMobileMenu}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#f4fbfa] px-3 py-2 text-[13px] font-semibold text-[#163a48]"
                    >
                      <User className="h-3.5 w-3.5 text-[#398f8b]" />
                      Profile
                    </Link>
                    <Link
                      to="/my-requests"
                      onClick={closeMobileMenu}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#f4fbfa] px-3 py-2 text-[13px] font-semibold text-[#163a48]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#398f8b]" />
                      My Requests
                    </Link>
                    {user?.role === 'SUPER_ADMIN' && (
                      <Link
                        to="/admin"
                        onClick={closeMobileMenu}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#eaf6f5] px-3 py-2 text-[13px] font-semibold text-[#246c68]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-[#398f8b]" />
                        Admin
                      </Link>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      closeMobileMenu();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="block w-full rounded-full bg-[#398f8b] px-4 py-2.5 text-center text-[13.5px] font-semibold text-white transition-colors hover:bg-[#2d7673]"
                >
                  Login / Sign Up
                </Link>
              )}
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
};
