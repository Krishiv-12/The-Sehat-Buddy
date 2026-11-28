import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Activity, Syringe, Clock, CheckCircle2 } from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';

export default function SurgeriesList() {
  useSEO({
    title: 'Advanced Surgeries & Procedures | Sehat Buddy',
    description: 'Find top-rated hospitals and expert surgeons for advanced medical procedures and surgeries.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';

  const [surgeries, setSurgeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  const categories = ['Orthopedics', 'Cardiology', 'General Surgery', 'Ophthalmology', 'Gynecology', 'Urology'];

  const fetchSurgeries = useCallback(async (search, category, page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const data = await publicService.getSurgeries({
        search,
        category,
        page,
        limit: 10,
      });
      setSurgeries(data.surgeries || []);
      setPagination({
        page: data.currentPage || 1,
        totalPages: data.totalPages || 1,
      });
    } catch (err) {
      setError('Failed to load surgeries. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSurgeries(initialSearch, initialCategory, 1);
  }, [fetchSurgeries, initialSearch, initialCategory]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchTerm !== initialSearch || selectedCategory !== initialCategory) {
        setSearchParams(prev => {
          if (searchTerm) prev.set('search', searchTerm);
          else prev.delete('search');
          
          if (selectedCategory) prev.set('category', selectedCategory);
          else prev.delete('category');
          
          return prev;
        });
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, selectedCategory, initialSearch, initialCategory, setSearchParams]);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <Container className="max-w-[1350px]">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">Surgeries & Procedures</h1>
          <p className="mt-1 text-sm text-slate-500">Expert care for advanced medical procedures</p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Sidebar / Filters */}
          <aside className="w-full lg:w-64 xl:w-72 shrink-0">
            <div className="rounded-[8px] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)] border border-slate-100">
              <h2 className="font-semibold text-slate-900 mb-4">Filters</h2>
              
              <div className="mb-5">
                <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Search Procedures
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Search className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    id="search"
                    className="block w-full rounded-md border border-slate-300 py-2 pl-10 pr-3 text-sm placeholder-slate-400 focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b]"
                    placeholder="e.g. Knee Replacement"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Category
                </label>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                  <div className="flex items-center">
                    <input
                      id="cat-all"
                      name="category"
                      type="radio"
                      className="h-4 w-4 border-slate-300 text-[#398f8b] focus:ring-[#398f8b]"
                      checked={selectedCategory === ''}
                      onChange={() => setSelectedCategory('')}
                    />
                    <label htmlFor="cat-all" className="ml-2 block text-sm text-slate-600">
                      All Surgeries
                    </label>
                  </div>
                  {categories.map((cat, idx) => (
                    <div key={idx} className="flex items-center">
                      <input
                        id={`cat-${idx}`}
                        name="category"
                        type="radio"
                        className="h-4 w-4 border-slate-300 text-[#398f8b] focus:ring-[#398f8b]"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                      />
                      <label htmlFor={`cat-${idx}`} className="ml-2 block text-sm text-slate-600">
                        {cat}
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="animate-pulse rounded-[8px] bg-white p-5 shadow-sm border border-slate-100 flex flex-col justify-between h-48">
                    <div>
                      <div className="h-5 w-3/4 bg-slate-200 rounded mb-3"></div>
                      <div className="h-4 w-1/2 bg-slate-200 rounded mb-2"></div>
                      <div className="h-4 w-1/3 bg-slate-200 rounded"></div>
                    </div>
                    <div className="flex justify-between items-end mt-4">
                      <div className="h-6 w-20 bg-slate-200 rounded"></div>
                      <div className="h-8 w-24 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : surgeries.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {surgeries.map((surgery) => (
                  <div key={surgery._id} className="flex flex-col justify-between rounded-[8px] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)] border border-slate-100 transition-shadow hover:shadow-md">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <Link to={`/surgeries/${surgery._id}`} className="group inline-block flex-1">
                          <h3 className="text-lg font-bold text-[#398f8b] group-hover:text-[#307c79] transition-colors line-clamp-2">
                            {surgery.name}
                          </h3>
                        </Link>
                        {surgery.category && (
                          <span className="shrink-0 inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                            {surgery.category}
                          </span>
                        )}
                      </div>
                      
                      <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                        {surgery.shortDescription || surgery.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
                        {surgery.recoveryTime && (
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-slate-400" />
                            <span>{surgery.recoveryTime} Recovery</span>
                          </div>
                        )}
                        {surgery.successRate && (
                          <div className="flex items-center gap-1.5">
                            <Activity className="h-4 w-4 text-slate-400" />
                            <span>{surgery.successRate} Success</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        {surgery.estimatedCost ? (
                          <div className="flex flex-col">
                            <span className="text-xs text-slate-400 font-medium">Est. Cost</span>
                            <span className="text-lg font-bold text-slate-900">₹{surgery.estimatedCost.toLocaleString('en-IN')}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-500">Cost varies by hospital</span>
                        )}
                      </div>
                      <Link
                        to={`/surgeries/${surgery._id}`}
                        className="inline-flex items-center justify-center rounded-[8px] bg-[#398f8b] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#307c79] focus:outline-none focus:ring-2 focus:ring-[#398f8b] focus:ring-offset-2"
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
                  <Syringe className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">No procedures found</h3>
                <p className="mt-1 text-sm text-slate-500 max-w-[300px]">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('');
                    setSearchParams({});
                  }}
                  className="mt-4 text-[#398f8b] text-sm font-medium hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-8 flex justify-center gap-2">
                <button
                  disabled={pagination.page === 1}
                  onClick={() => fetchSurgeries(searchTerm, selectedCategory, pagination.page - 1)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="flex items-center px-2 text-sm text-slate-600">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <button
                  disabled={pagination.page === pagination.totalPages}
                  onClick={() => fetchSurgeries(searchTerm, selectedCategory, pagination.page + 1)}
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
