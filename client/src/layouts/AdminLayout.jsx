import { useState } from 'react';
import { Outlet, Link, useLocation, ScrollRestoration } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Users, Hospital, Stethoscope, TestTube, Syringe, HeartPulse, ShieldPlus, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/layout/Logo';
import { cn } from '../utils/cn';

const adminNavItems = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
  { label: 'Appointments', icon: CalendarDays, href: '/admin/appointments' },
  { label: 'Doctors', icon: Stethoscope, href: '/admin/doctors' },
  { label: 'Hospitals', icon: Hospital, href: '/admin/hospitals' },
  { label: 'Lab Tests', icon: TestTube, href: '/admin/lab-tests' },
  { label: 'Surgeries', icon: Syringe, href: '/admin/surgeries' },
  { label: 'Care Services', icon: HeartPulse, href: '/admin/care-services' },
  { label: 'Health Content', icon: ShieldPlus, href: '/admin/health-content' },
  { label: 'Users', icon: Users, href: '/admin/users' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex lg:flex-col",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100">
          <Logo />
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-500">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-3 mb-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3">Management</p>
          </div>
          <nav className="space-y-1 px-3">
            {adminNavItems.map((item) => {
              const isActive = location.pathname === item.href || (item.href !== '/admin' && location.pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-[#398f8b]/10 text-[#398f8b]" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <Icon className={cn("h-5 w-5", isActive ? "text-[#398f8b]" : "text-slate-400")} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center">
              <span className="font-bold text-slate-600 text-sm">{user?.name?.charAt(0)}</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{user?.name}</p>
              <p className="text-xs text-slate-500">Super Admin</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white border-b border-slate-200 flex items-center px-4 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-slate-600 hover:bg-slate-50 rounded-md mr-3"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-bold text-slate-900">Admin Dashboard</span>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </div>
  );
}
