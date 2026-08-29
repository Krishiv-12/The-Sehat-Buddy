import { Search, MapPin, ChevronDown } from 'lucide-react';

export const DoctorSearch = () => {
  return (
    <div
      className="
        relative z-30 mx-auto -mt-6 w-[calc(100%-2rem)] max-w-[1200px]
        rounded-2xl border border-white/50 bg-white/80 p-4 shadow-[0_20px_40px_-15px_rgba(28,63,70,0.1)]
        backdrop-blur-xl ring-1 ring-slate-100 transition-all duration-300
        hover:shadow-[0_25px_50px_-12px_rgba(28,63,70,0.15)]
        animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300
        lg:-mt-20 lg:p-5
      "
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-3">
        {/* Looking For */}
        <div className="flex flex-1 flex-col gap-1.5">
          <label
            htmlFor="doctor-search-input"
            className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400"
          >
            I&apos;m looking for
          </label>
          <div
            className="
              group flex items-center gap-3 rounded-xl border border-slate-200 bg-white
              px-3.5 py-3 transition-colors duration-200
              hover:border-slate-300
              focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-50
            "
          >
            <Search
              className="h-5 w-5 shrink-0 text-slate-400 transition-colors group-focus-within:text-teal-600"
              strokeWidth={2}
            />
            <input
              id="doctor-search-input"
              type="text"
              placeholder="Doctor, Speciality, Treatment..."
              className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Speciality Dropdown */}
        <div className="flex flex-1 flex-col gap-1.5">
          <span className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Speciality
          </span>
          <button
            type="button"
            className="
              flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white
              px-3.5 py-3 text-left transition-colors duration-200
              hover:border-slate-300
              focus-visible:border-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-50
            "
          >
            <span className="truncate text-sm font-medium text-slate-500">
              Select Speciality
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-slate-400"
              strokeWidth={2.5}
            />
          </button>
        </div>

        {/* Location Dropdown */}
        <div className="flex flex-1 flex-col gap-1.5">
          <span className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Location
          </span>
          <button
            type="button"
            className="
              flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white
              px-3.5 py-3 text-left transition-colors duration-200
              hover:border-slate-300
              focus-visible:border-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-50
            "
          >
            <div className="flex min-w-0 items-center gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-slate-400" strokeWidth={2} />
              <span className="truncate text-sm font-medium text-slate-500">
                Select Location
              </span>
            </div>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-slate-400"
              strokeWidth={2.5}
            />
          </button>
        </div>

        {/* Search Button */}
        <button
          type="button"
          className="
            h-[52px] w-full shrink-0 rounded-xl bg-[#398f8b] px-6 text-[14px] font-bold text-white
            shadow-lg shadow-teal-600/30 transition-all duration-300
            hover:-translate-y-0.5 hover:bg-[#2d7370] hover:shadow-teal-700/40
            active:translate-y-0 active:shadow-md
            lg:w-[140px]
          "
        >
          Search
        </button>
      </div>
    </div>
  );
};