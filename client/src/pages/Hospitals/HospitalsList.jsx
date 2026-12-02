import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Building2 } from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';

export default function HospitalsList() {
  useSEO({
    title: 'Top Hospitals & Clinics | Sehat Buddy',
    description: 'Find and book appointments at the best hospitals and clinics near you.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  const fetchHospitals = useCallback(async (search, page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const data = await publicService.getHospitals({
        search,
        page,
        limit: 10,
      });
      setHospitals(data.hospitals || []);
      setPagination({
        page: data.currentPage || 1,
        totalPages: data.totalPages || 1,
      });
    } catch (err) {
      setError('Failed to load hospitals. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchHospitals(initialSearch, 1);
  }, [fetchHospitals, initialSearch]);

  // Debounced search handling
  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchTerm !== initialSearch) {
        setSearchParams(prev => {
          if (searchTerm) prev.set('search', searchTerm);
          else prev.delete('search');
          return prev;
        });
      }
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm, initialSearch, setSearchParams]);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <Container className="max-w-[1350px]">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">Hospitals & Clinics</h1>
            <p className="mt-1 text-sm text-slate-500">Discover premium healthcare facilities</p>
          </div>
          
          <div className="w-full md:w-72 relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full rounded-md border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm shadow-sm placeholder-slate-400 focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b]"
              placeholder="Search hospitals by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-md bg-red-50 p-4 border border-red-100">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse rounded-[8px] bg-white p-5 shadow-sm border border-slate-100 flex flex-col gap-4">
                <div className="h-48 w-full rounded-md bg-slate-200"></div>
                <div className="h-5 w-3/4 bg-slate-200 rounded"></div>
                <div className="h-4 w-1/2 bg-slate-200 rounded"></div>
                <div className="h-10 w-full bg-slate-200 rounded mt-2"></div>
              </div>
            ))}
          </div>
        ) : hospitals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hospitals.map((hospital) => (
              <div key={hospital._id} className="flex flex-col rounded-[8px] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)] border border-slate-100 transition-shadow hover:shadow-md">
                
                {/* Hospital Image / Cover */}
                <div className="h-48 w-full rounded-md bg-slate-100 mb-4 flex items-center justify-center border border-slate-200 overflow-hidden">
                  {hospital.coverImage || hospital.logo ? (
                    <img
                      src={hospital.coverImage || hospital.logo}
                      alt={hospital.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Building2 className="h-12 w-12 text-slate-300" />
                  )}
                </div>

                <div className="flex-1 flex flex-col">
                  <Link to={`/hospitals/${hospital._id}`} className="inline-block group">
                    <h3 className="text-lg font-bold text-[#398f8b] group-hover:text-[#307c79] transition-colors line-clamp-1">
                      {hospital.name}
                    </h3>
                  </Link>
                  
                  <div className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
                    <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#398f8b]" />
                    <span className="line-clamp-2">
                      {[hospital.address, hospital.locality, hospital.city, hospital.state].filter(Boolean).join(', ')}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
                    {hospital.facilities?.slice(0, 3).map((facility, i) => (
                      <span key={i} className="inline-flex items-center rounded-md bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600 border border-slate-200">
                        {facility}
                      </span>
                    ))}
                    {hospital.facilities?.length > 3 && (
                      <span className="inline-flex items-center rounded-md bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-500 border border-slate-200">
                        +{hospital.facilities.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to={`/hospitals/${hospital._id}`}
                    className="flex w-full items-center justify-center rounded-[8px] bg-[#398f8b] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#307c79] focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-[8px] bg-white py-16 px-4 shadow-sm border border-slate-100 text-center">
            <div className="rounded-full bg-slate-50 p-4 mb-4">
              <Building2 className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">No hospitals found</h3>
            <p className="mt-1 text-sm text-slate-500 max-w-[300px]">
              Try adjusting your search terms to find what you're looking for.
            </p>
            {searchTerm && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSearchParams({});
                }}
                className="mt-4 text-[#398f8b] text-sm font-medium hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            <button
              disabled={pagination.page === 1}
              onClick={() => fetchHospitals(searchTerm, pagination.page - 1)}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="flex items-center px-2 text-sm text-slate-600">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              disabled={pagination.page === pagination.totalPages}
              onClick={() => fetchHospitals(searchTerm, pagination.page + 1)}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </Container>
    </div>
  );
}
