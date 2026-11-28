import { useState, useEffect, useRef } from 'react';
import { publicService } from '../../services/publicService';
import { adminService } from '../../services/adminService';
import { Check, ChevronDown, Plus, X, Loader2, Search } from 'lucide-react';

export default function SpecialityMultiSelect({
  selected = [],
  onChange,
  label = 'Specialities',
  required = false,
  placeholder = 'Click or type to search / add specialities...',
}) {
  const [specialities, setSpecialities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState(null);

  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    fetchSpecialities();
  }, []);

  const fetchSpecialities = async () => {
    try {
      setLoading(true);
      const res = await publicService.getSpecialities();
      const list = Array.isArray(res) ? res : res?.data || res?.specialities || [];
      setSpecialities(list);
    } catch (err) {
      console.error('Failed to load specialities', err);
      // Fallback to adminService if publicService has an issue
      try {
        const adminRes = await adminService.getAllSpecialities();
        const adminList = Array.isArray(adminRes) ? adminRes : adminRes?.data || [];
        setSpecialities(adminList);
      } catch (adminErr) {
        setError('Could not load specialities.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const toggleSelect = (id) => {
    const exists = selected.includes(id);
    if (exists) {
      onChange(selected.filter((item) => item !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  const removeSpeciality = (id, e) => {
    e.stopPropagation();
    onChange(selected.filter((item) => item !== id));
  };

  const handleCreateNew = async () => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    // Check if it already exists case-insensitively
    const existing = specialities.find(
      (s) => s.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (existing) {
      if (!selected.includes(existing._id)) {
        onChange([...selected, existing._id]);
      }
      setSearchQuery('');
      return;
    }

    try {
      setIsCreating(true);
      setError(null);
      const res = await adminService.createSpeciality({
        name: trimmed,
        description: `${trimmed} medical speciality`,
      });

      const newSpec = res?.data || res;
      if (newSpec && newSpec._id) {
        setSpecialities((prev) => [...prev, newSpec].sort((a, b) => a.name.localeCompare(b.name)));
        onChange([...selected, newSpec._id]);
        setSearchQuery('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create new speciality');
    } finally {
      setIsCreating(false);
    }
  };

  const filteredSpecialities = specialities.filter((spec) =>
    spec.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const exactMatchExists = specialities.some(
    (spec) => spec.name.toLowerCase() === searchQuery.trim().toLowerCase()
  );

  const selectedItems = specialities.filter((spec) => selected.includes(spec._id));

  return (
    <div className="space-y-1 relative" ref={containerRef}>
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <span className="text-xs text-slate-400">
          {selected.length} selected
        </span>
      </div>

      {/* Main interactive container */}
      <div
        onClick={() => {
          setIsOpen(true);
          inputRef.current?.focus();
        }}
        className={`min-h-[46px] w-full p-2 border rounded-lg bg-white cursor-text transition-all duration-200 flex flex-wrap items-center gap-1.5 ${
          isOpen
            ? 'border-[#398f8b] ring-2 ring-[#398f8b]/20 shadow-sm'
            : 'border-slate-300 hover:border-slate-400'
        } ${required && selected.length === 0 ? 'border-dashed' : ''}`}
      >
        {/* Selected badge pills */}
        {selectedItems.map((spec) => (
          <span
            key={spec._id}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#398f8b]/10 text-[#256c69] border border-[#398f8b]/20 transition-colors animate-in fade-in"
          >
            <span>{spec.name}</span>
            <button
              type="button"
              onClick={(e) => removeSpeciality(spec._id, e)}
              className="hover:bg-[#398f8b]/20 p-0.5 rounded-full transition-colors"
              title="Remove"
            >
              <X className="w-3 h-3 text-[#256c69]" />
            </button>
          </span>
        ))}

        {/* Search / typing input */}
        <div className="flex-1 min-w-[140px] flex items-center">
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if (searchQuery.trim()) {
                  handleCreateNew();
                }
              } else if (e.key === 'Escape') {
                setIsOpen(false);
              }
            }}
            placeholder={selected.length === 0 ? placeholder : 'Add more...'}
            className="w-full bg-transparent border-none p-1 text-sm outline-none focus:ring-0 text-slate-800 placeholder-slate-400"
          />
        </div>

        {/* Dropdown toggle icon */}
        <div className="flex items-center gap-1 text-slate-400 pr-1">
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin text-[#398f8b]" />
          ) : (
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                isOpen ? 'rotate-180 text-[#398f8b]' : ''
              }`}
            />
          )}
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}

      {/* Dropdown panel */}
      {isOpen && (
        <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden max-h-64 flex flex-col animate-in fade-in slide-in-from-top-2 duration-150">
          {/* Quick search info bar */}
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              {searchQuery ? `Filtering by "${searchQuery}"` : 'Select specialities below'}
            </span>
            <span>{filteredSpecialities.length} available</span>
          </div>

          {/* Options list */}
          <div className="overflow-y-auto flex-1 divide-y divide-slate-100">
            {filteredSpecialities.length > 0 ? (
              filteredSpecialities.map((spec) => {
                const isChecked = selected.includes(spec._id);
                return (
                  <div
                    key={spec._id}
                    onClick={() => toggleSelect(spec._id)}
                    className={`px-3 py-2.5 flex items-center justify-between cursor-pointer transition-colors text-sm ${
                      isChecked
                        ? 'bg-[#398f8b]/5 text-[#256c69] font-medium'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          isChecked
                            ? 'bg-[#398f8b] border-[#398f8b] text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>{spec.name}</span>
                    </div>

                    {spec.description && (
                      <span className="text-xs text-slate-400 truncate max-w-[200px] hidden sm:inline">
                        {spec.description}
                      </span>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="px-4 py-4 text-center text-sm text-slate-400">
                No matching specialities found
              </div>
            )}
          </div>

          {/* "+ Add new speciality" banner if query typed */}
          {searchQuery.trim().length >= 2 && !exactMatchExists && (
            <div className="p-2 border-t border-slate-200 bg-slate-50">
              <button
                type="button"
                disabled={isCreating}
                onClick={handleCreateNew}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold text-white bg-[#398f8b] hover:bg-[#307c79] rounded-md transition-colors disabled:opacity-50 shadow-sm"
              >
                {isCreating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                <span>Add "{searchQuery.trim()}" as New Speciality</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Helper text */}
      <p className="text-xs text-slate-500">
        Click to toggle items or type in the box to search / add any custom speciality.
      </p>
    </div>
  );
}
