import { Link } from 'react-router-dom';

import { AlertCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center animate-in fade-in duration-500">
      <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 mb-8 shadow-sm">
        <AlertCircle className="h-12 w-12 text-slate-400" />
      </div>
      <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">404</h1>
      <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-4">Page Not Found</h2>
      <p className="text-slate-500 mb-8 max-w-md text-[15px] leading-relaxed">
        We can't seem to find the page you're looking for. It might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link 
        to="/"
        className="px-8 py-3.5 bg-[#398f8b] text-white font-semibold rounded-lg hover:bg-[#307c79] transition-all shadow-sm active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2"
      >
        Return to Homepage
      </Link>
    </div>
  );
};

export default NotFound;
