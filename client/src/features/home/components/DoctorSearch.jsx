import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Stethoscope, ChevronDown } from 'lucide-react';
import { publicService } from '../../../services/publicService';

const CITIES = ['New Delhi', 'Bangalore', 'Mumbai', 'Hyderabad', 'Chennai'];

export const DoctorSearch = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [speciality, setSpeciality] = useState('');
  const [city, setCity] = useState('');
  const [specialities, setSpecialities] = useState([]);

  useEffect(() => {
    let isMounted = true;
    publicService
      .getSpecialities()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.data || data?.specialities || [];
        if (isMounted) setSpecialities(list);
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchText.trim()) params.set('search', searchText.trim());
    if (speciality) params.set('speciality', speciality);
    if (city) params.set('city', city);
    const qs = params.toString();
    navigate(qs ? `/doctors?${qs}` : '/doctors');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        relative z-30 mx-auto -mt-6 w-[calc(100%-2rem)] max-w-[1200px]
        rounded-2xl border border-teal-100/80 bg-white/95 p-4 shadow-[0_20px_45px_-15px_rgba(20,44,61,0.12)]
        backdrop-blur-xl transition-all duration-300
        hover:shadow-[0_25px_50px_-12px_rgba(20,44,61,0.16)]
        lg:-mt-12 lg:p-5
      "
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-3">
        {/* Search Input */}
        <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-5">
          <label
            htmlFor="doctor-search-input"
            className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400"
          >
            I&apos;m looking for
          </label>
          <div className="group flex h-[48px] items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 transition-colors hover:border-slate-300 focus-within:border-[#398f8b] focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-50">
            <Search className="h-4 w-4 shrink-0 text-slate-400 group-focus-within:text-[#398f8b]" strokeWidth={2} />
            <input
              id="doctor-search-input"
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Doctor name, speciality, symptom..."
              className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Speciality Select */}
        <div className="flex flex-col gap-1.5 lg:col-span-3">
          <label
            htmlFor="hero-speciality-select"
            className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400"
          >
            Speciality
          </label>
          <div className="relative flex h-[48px] items-center rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 transition-colors hover:border-slate-300 focus-within:border-[#398f8b] focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-50">
            <Stethoscope className="mr-2 h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
            <select
              id="hero-speciality-select"
              value={speciality}
              onChange={(e) => setSpeciality(e.target.value)}
              className="w-full appearance-none bg-transparent pr-6 text-sm font-medium text-slate-700 outline-none cursor-pointer"
            >
              <option value="">All Specialities</option>
              {specialities.map((spec) => (
                <option key={spec._id} value={spec.slug}>
                  {spec.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-slate-400" />
          </div>
        </div>

        {/* City Select */}
        <div className="flex flex-col gap-1.5 lg:col-span-2">
          <label
            htmlFor="hero-city-select"
            className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400"
          >
            Location
          </label>
          <div className="relative flex h-[48px] items-center rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 transition-colors hover:border-slate-300 focus-within:border-[#398f8b] focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-50">
            <MapPin className="mr-2 h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
            <select
              id="hero-city-select"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full appearance-none bg-transparent pr-6 text-sm font-medium text-slate-700 outline-none cursor-pointer"
            >
              <option value="">All Cities</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-slate-400" />
          </div>
        </div>

        {/* Search Button */}
        <div className="sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            className="
              h-[48px] w-full rounded-xl bg-[#398f8b] px-5 text-sm font-bold text-white
              shadow-md shadow-teal-900/15 transition-all duration-200
              hover:-translate-y-0.5 hover:bg-[#2d7673] hover:shadow-lg
              active:translate-y-0
            "
          >
            Search
          </button>
        </div>
      </div>
    </form>
  );
};
