import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, User, ChevronRight } from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';

export default function DoctorsList() {
  useSEO({
    title: 'Find the Best Doctors | Sehat Buddy',
    description: 'Search and book appointments with top doctors across various specialities.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialSpeciality = searchParams.get('speciality') || '';

  const [doctors, setDoctors] = useState([]);
  const [specialities, setSpecialities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedSpeciality, setSelectedSpeciality] = useState(initialSpeciality);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  // Fetch specialities on mount
  useEffect(() => {
    const fetchSpecialities = async () => {
      try {
        const data = await publicService.getSpecialities();
        const list = Array.isArray(data) ? data : data?.data || data?.specialities || [];
        setSpecialities(list);
      } catch (err) {
        console.error('Failed to load specialities', err);
      }
    };
    fetchSpecialities();
  }, []);

  // Fetch doctors
  const fetchDoctors = useCallback(async (search, spec, page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const data = await publicService.getDoctors({
        search,
        speciality: spec,
        page,
        limit: 10,
      });
      setDoctors(data.doctors || []);
      setPagination({
        page: data.currentPage || 1,
        totalPages: data.totalPages || 1,
      });
    } catch (err) {
      setError('Failed to load doctors. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch and handle URL params change (except we debounce search)
  useEffect(() => {
    fetchDoctors(initialSearch, initialSpeciality, 1);
  }, [fetchDoctors, initialSearch, initialSpeciality]);

  // Debounced search handling
  useEffect(() => {
    const handler = setTimeout(() => {
      // Only update URL if it actually changed to avoid infinite loop
      if (searchTerm !== initialSearch || selectedSpeciality !== initialSpeciality) {
        setSearchParams(prev => {
          if (searchTerm) prev.set('search', searchTerm);
          else prev.delete('search');
          
          if (selectedSpeciality) prev.set('speciality', selectedSpeciality);
          else prev.delete('speciality');
          
          return prev;
        });
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, selectedSpeciality, initialSearch, initialSpeciality, setSearchParams]);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <Container className="max-w-[1350px]">
        {/* Breadcrumb / Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">Find a Doctor</h1>
          <p className="mt-1 text-sm text-slate-500">Book appointments with top healthcare professionals</p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Sidebar / Filters */}
          <aside className="w-full lg:w-64 xl:w-72 shrink-0">
            <div className="rounded-[8px] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)] border border-slate-100">
              <h2 className="font-semibold text-slate-900 mb-4">Filters</h2>
              
              {/* Search */}
              <div className="mb-5">
                <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Search Name
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Search className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    id="search"
                    className="block w-full rounded-md border border-slate-300 py-2 pl-10 pr-3 text-sm placeholder-slate-400 focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b]"
                    placeholder="e.g. Dr. John"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* Specialities */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Speciality
                </label>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                  <div className="flex items-center">
                    <input
                      id="spec-all"
                      name="speciality"
                      type="radio"
                      className="h-4 w-4 border-slate-300 text-[#398f8b] focus:ring-[#398f8b]"
                      checked={selectedSpeciality === ''}
                      onChange={() => {
                        setSelectedSpeciality('');
                        setSearchParams((prev) => {
                          if (searchTerm) prev.set('search', searchTerm);
                          else prev.delete('search');
                          prev.delete('speciality');
                          return prev;
                        });
                      }}
                    />
                    <label htmlFor="spec-all" className="ml-2 block text-sm text-slate-600 cursor-pointer">
                      All Specialities
                    </label>
                  </div>
                  {specialities.map((spec) => (
                    <div key={spec._id} className="flex items-center">
                      <input
                        id={`spec-${spec._id}`}
                        name="speciality"
                        type="radio"
                        className="h-4 w-4 border-slate-300 text-[#398f8b] focus:ring-[#398f8b]"
                        checked={selectedSpeciality === spec.slug || selectedSpeciality === spec._id}
                        onChange={() => {
                          setSelectedSpeciality(spec.slug);
                          setSearchParams((prev) => {
                            if (searchTerm) prev.set('search', searchTerm);
                            else prev.delete('search');
                            prev.set('speciality', spec.slug);
                            return prev;
                          });
                        }}
                      />
                      <label htmlFor={`spec-${spec._id}`} className="ml-2 block text-sm text-slate-600 cursor-pointer">
                        {spec.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {error && (
              <div className="mb-6 rounded-md bg-red-50 p-4 border border-red-100">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse rounded-[8px] bg-white p-5 shadow-sm border border-slate-100 flex gap-4">
                    <div className="h-24 w-24 rounded-full bg-slate-200"></div>
                    <div className="flex-1 py-2">
                      <div className="h-5 w-48 bg-slate-200 rounded mb-3"></div>
                      <div className="h-4 w-32 bg-slate-200 rounded mb-4"></div>
                      <div className="h-4 w-full bg-slate-200 rounded max-w-[400px]"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : doctors.length > 0 ? (
              <div className="space-y-4">
                {doctors.map((doctor) => (
                  <div key={doctor._id} className="rounded-[8px] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)] border border-slate-100 transition-shadow hover:shadow-md flex flex-col sm:flex-row gap-5">
                    {/* Doctor Avatar */}
                    <div className="shrink-0 flex justify-center sm:block">
                      {doctor.profileImage ? (
                        <img 
                          src={doctor.profileImage} 
                          alt={`Dr. ${doctor.firstName} ${doctor.lastName}`} 
                          className="h-[100px] w-[100px] object-cover rounded-full border border-slate-100"
                        />
                      ) : (
                        <div className="h-[100px] w-[100px] rounded-full bg-teal-50 flex items-center justify-center border border-teal-100 text-[#398f8b] font-bold text-xl">
                          {doctor.firstName?.[0]}{doctor.lastName?.[0]}
                        </div>
                      )}
                    </div>

                    {/* Doctor Info */}
                    <div className="flex-1 flex flex-col sm:flex-row justify-between gap-4">
                      <div>
                        <Link to={`/doctors/${doctor._id}`} className="inline-block group">
                          <h3 className="text-lg font-bold text-[#398f8b] group-hover:text-[#307c79] flex items-center gap-1 transition-colors">
                            Dr. {doctor.firstName} {doctor.lastName}
                          </h3>
                        </Link>
                        <p className="text-sm font-medium text-slate-700 mt-1">
                          {doctor.specialities?.map((s) => s.name).join(', ') || 'General Specialist'}
                        </p>
                        <p className="text-sm text-slate-500 mt-1">
                          {doctor.experience} {doctor.experience === 1 ? 'Year' : 'Years'} Experience
                          {doctor.locations?.[0]?.city ? ` • ${doctor.locations[0].locality ? `${doctor.locations[0].locality}, ` : ''}${doctor.locations[0].city}` : ''}
                        </p>
                        
                        <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
                          {doctor.qualifications?.slice(0, 3).map((q, i) => (
                            <span key={i} className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                              {q}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action */}
                      <div className="flex shrink-0 flex-col justify-end sm:justify-start sm:items-end gap-3 mt-4 sm:mt-0 border-t border-slate-100 sm:border-0 pt-4 sm:pt-0">
                        <div className="text-sm font-semibold text-slate-800">
                          Consultation Fee: ₹{doctor.consultationFee}
                        </div>
                        <Link
                          to={`/doctors/${doctor._id}`}
                          className="inline-flex items-center justify-center rounded-[8px] bg-[#398f8b] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#307c79] focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2 w-full sm:w-auto"
                        >
                          Book Appointment
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-[8px] bg-white py-16 px-4 shadow-sm border border-slate-100 text-center">
                <div className="rounded-full bg-slate-50 p-4 mb-4">
                  <Search className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">No doctors found</h3>
                <p className="mt-1 text-sm text-slate-500 max-w-[300px]">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedSpeciality('');
                    setSearchParams({});
                  }}
                  className="mt-4 text-[#398f8b] text-sm font-medium hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {pagination.totalPages > 1 && (
              <div className="mt-8 flex justify-center gap-2">
                <button
                  disabled={pagination.page === 1}
                  onClick={() => fetchDoctors(searchTerm, selectedSpeciality, pagination.page - 1)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="flex items-center px-2 text-sm text-slate-600">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <button
                  disabled={pagination.page === pagination.totalPages}
                  onClick={() => fetchDoctors(searchTerm, selectedSpeciality, pagination.page + 1)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
