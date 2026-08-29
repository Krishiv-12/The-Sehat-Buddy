import { HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Logo = ({ variant = 'dark' }) => {
  const isLight = variant === 'light';

  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div
        className={
          isLight
            ? 'flex items-center justify-center bg-white/10 p-2 rounded-xl group-hover:bg-white/[0.15] transition-colors'
            : 'flex items-center justify-center bg-teal-50 p-2 rounded-xl group-hover:bg-teal-100 transition-colors'
        }
      >
        <HeartPulse
          className={isLight ? 'w-8 h-8 text-teal-300' : 'w-8 h-8 text-teal-600'}
          strokeWidth={2.5}
        />
      </div>
      <div className="flex flex-col">
        <span
          className={
            isLight
              ? 'text-xl font-bold text-white leading-tight'
              : 'text-xl font-bold text-[#398b88] leading-tight'
          }
        >
          The Sehat Buddy
        </span>
        <span
          className={
            isLight
              ? 'text-[10px] font-medium text-teal-50/50 uppercase tracking-widest leading-none'
              : 'text-[10px] font-medium text-slate-500 uppercase tracking-widest leading-none'
          }
        >
          Your Health. Our Priority.
        </span>
      </div>
    </Link>
  );
};