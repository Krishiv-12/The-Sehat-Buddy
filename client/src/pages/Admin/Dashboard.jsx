import { Users, CalendarDays, Stethoscope, Hospital } from 'lucide-react';

const stats = [
  { label: 'Total Appointments', value: '1,248', icon: CalendarDays, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Registered Users', value: '8,542', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Active Doctors', value: '142', icon: Stethoscope, color: 'text-purple-600', bg: 'bg-purple-100' },
  { label: 'Partner Hospitals', value: '38', icon: Hospital, color: 'text-amber-600', bg: 'bg-amber-100' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Welcome to the Super Admin control panel.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex items-center gap-4">
              <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${stat.bg}`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 h-64 flex flex-col items-center justify-center text-center">
        <h2 className="text-lg font-semibold text-slate-700 mb-2">Detailed Analytics Coming Soon</h2>
        <p className="text-sm text-slate-500 max-w-sm">
          More comprehensive charts and reports will be implemented in future phases. Use the sidebar to manage specific entities.
        </p>
      </div>
    </div>
  );
}
