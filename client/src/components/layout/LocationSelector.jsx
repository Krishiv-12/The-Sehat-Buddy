import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ChevronDown, Check } from 'lucide-react';
import { cn } from '../../utils/cn';

const CITIES = ['New Delhi', 'Bangalore', 'Mumbai', 'Hyderabad', 'Chennai'];

export const LocationSelector = () => {
  const [selectedCity, setSelectedCity] = useState('New Delhi');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectCity = (city) => {
    setSelectedCity(city);
    setIsOpen(false);
    navigate(`/doctors?city=${encodeURIComponent(city)}`);
  };

  return (
    <div ref={containerRef} className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={cn(
          'flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors duration-200',
          isOpen
            ? 'border-[#398f8b]/50 bg-[#f4fbfa] text-[#163a48]'
            : 'border-slate-200/90 bg-white text-[#52606b] hover:border-[#398f8b]/40 hover:bg-slate-50/80'
        )}
      >
        <MapPin className="h-4 w-4 text-[#398f8b]" strokeWidth={2} />
        <span className="whitespace-nowrap">{selectedCity}</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-slate-400 transition-transform duration-200',
            isOpen && 'rotate-180 text-[#398f8b]'
          )}
          strokeWidth={2}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-2xl border border-teal-100/80 bg-white p-1.5 shadow-xl shadow-teal-900/10 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Select City
          </div>
          {CITIES.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => handleSelectCity(city)}
              className={cn(
                'flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors',
                selectedCity === city
                  ? 'bg-[#eaf6f5] text-[#246c68] font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-[#163a48]'
              )}
            >
              <span>{city}</span>
              {selectedCity === city && <Check className="h-3.5 w-3.5 text-[#398f8b]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
