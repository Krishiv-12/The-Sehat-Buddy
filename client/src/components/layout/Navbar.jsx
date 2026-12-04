import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, User, LogOut, ShieldCheck, FileText } from 'lucide-react';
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

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Add subtle elevation on scroll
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

  // Close menus automatically on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    closeMobileMenu();
    setIsProfileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-t-2 border-t-[#398f8b] bg-white/95 backdrop-blur-md transition-all duration-300',
        isScrolled
          ? 'border-b border-teal-100/80 shadow-[0_4px_20px_rgba(20,44,61,0.06)]'
          : 'border-b border-teal-100/60'
      )}
    >
      <Container className="max-w-[1350px]">
        <div className="flex h-[64px] items-center justify-between gap-3 sm:h-[68px] md:gap-6">
          {/* Logo */}
          <div className="min-w-0 shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden flex-1 items-center justify-center gap-1.5 lg:flex xl:gap-2">
            {navigationItems.map((item) => {
              const isActive =
                location.pathname === item.href ||
                (item.href !== '/' && location.pathname.startsWith(item.href));

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={cn(
                    'whitespace-nowrap rounded-lg px-3.5 py-2 text-[13.5px] font-semibold transition-all duration-200 xl:text-[14px]',
                    isActive
                      ? 'bg-[#eaf6f5] text-[#246c68]'
                      : 'text-[#163a48]/80 hover:bg-teal-50/70 hover:text-[#398f8b]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3">
            <LocationSelector />

            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-teal-200/80 bg-[#f4fbfa] px-3 py-1.5 text-[13px] font-semibold text-[#163a48] shadow-sm transition-colors hover:border-[#398f8b]/40 hover:bg-[#eaf6f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#398f8b]"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#398f8b] text-white">
                    <User className="h-3.5 w-3.5" />
                  </div>
                  <span className="hidden xl:block">{user?.name?.split(' ')[0] || 'Profile'}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#398f8b]" />
                </button>

                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 origin-top-right rounded-xl border border-teal-100 bg-white py-1.5 shadow-xl shadow-teal-900/10 focus:outline-none">
                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-[#163a48] hover:bg-teal-50/70 hover:text-[#398f8b]"
                      onClick={() => setIsProfileMenuOpen(false)}
                    >
                      <User className="h-4 w-4 text-[#398f8b]" />
                      My Profile
                    </Link>
                    <Link
                      to="/my-requests"
                      className="flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-[#163a48] hover:bg-teal-50/70 hover:text-[#398f8b]"
                      onClick={() => setIsProfileMenuOpen(false)}
                    >
                      <FileText className="h-4 w-4 text-[#398f8b]" />
                      My Requests
                    </Link>
                    {user?.role === 'SUPER_ADMIN' && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-[#246c68] hover:bg-teal-50/70"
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
                      className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm font-medium text-rose-600 hover:bg-rose-50"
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
                  rounded-xl
                  bg-[#398f8b]
                  px-4
                  py-2.5
                  text-[13px]
                  font-semibold
                  text-white
                  shadow-sm
                  shadow-teal-900/10
                  transition-all
                  duration-200
                  hover:bg-[#2d7673]
                  active:bg-[#246360]
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#398f8b]
                  xl:px-5
                "
              >
                Login / Sign Up
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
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
              rounded-lg
              border
              border-teal-100
              bg-[#f4fbfa]
              text-[#163a48]
              transition-colors
              hover:bg-teal-50
              lg:hidden
            "
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5 text-[#398f8b]" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      {/* Compact Mobile Menu */}
      <div
        className={cn(
          'overflow-hidden border-t border-teal-100/80 bg-white/98 overscroll-contain transition-[max-height,opacity] duration-250 ease-in-out lg:hidden',
          isMobileMenuOpen
            ? 'max-h-[75vh] overflow-y-auto opacity-100 shadow-lg'
            : 'pointer-events-none max-h-0 opacity-0'
        )}
      >
        <Container className="py-3">
          <nav className="grid grid-cols-2 gap-1.5">
            {navigationItems.map((item) => {
              const isActive =
                location.pathname === item.href ||
                (item.href !== '/' && location.pathname.startsWith(item.href));

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeMobileMenu}
                  className={cn(
                    'flex items-center rounded-lg px-3 py-2.5 text-[13.5px] font-semibold transition-colors',
                    isActive
                      ? 'bg-[#eaf6f5] text-[#246c68]'
                      : 'text-[#163a48]/85 hover:bg-slate-50 active:text-[#398f8b]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-slate-100 pt-3">
            {isAuthenticated ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to="/profile"
                    onClick={closeMobileMenu}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#f4fbfa] px-3 py-2 text-[13px] font-semibold text-[#163a48]"
                  >
                    <User className="h-3.5 w-3.5 text-[#398f8b]" />
                    Profile
                  </Link>
                  <Link
                    to="/my-requests"
                    onClick={closeMobileMenu}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#f4fbfa] px-3 py-2 text-[13px] font-semibold text-[#163a48]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#398f8b]" />
                    My Requests
                  </Link>
                  {user?.role === 'SUPER_ADMIN' && (
                    <Link
                      to="/admin"
                      onClick={closeMobileMenu}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#eaf6f5] px-3 py-2 text-[13px] font-semibold text-[#246c68]"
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
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-rose-600 hover:bg-rose-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="block w-full rounded-xl bg-[#398f8b] px-4 py-2.5 text-center text-[13.5px] font-semibold text-white transition-colors hover:bg-[#2d7673]"
              >
                Login / Sign Up
              </Link>
            )}
          </div>
        </Container>
      </div>
    </header>
  );
};
