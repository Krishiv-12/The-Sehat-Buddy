import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, FileText, Clock, PlayCircle, BookOpen } from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';

export default function HealthContentList() {
  useSEO({
    title: 'Health Articles & Guides | Sehat Buddy',
    description: 'Read expert health articles, watch medical videos, and discover comprehensive wellness guides.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialContentType = searchParams.get('contentType') || '';

  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedType, setSelectedType] = useState(initialContentType);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  const contentTypes = ['ARTICLE', 'VIDEO', 'GUIDE'];

  const fetchContent = useCallback(async (search, type, page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const data = await publicService.getHealthContent({
        search,
        contentType: type,
        page,
        limit: 12,
      });
      setContents(data.contents || []);
      setPagination({
        page: data.currentPage || 1,
        totalPages: data.totalPages || 1,
      });
    } catch (err) {
      setError('Failed to load health content. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContent(initialSearch, initialContentType, 1);
  }, [fetchContent, initialSearch, initialContentType]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchTerm !== initialSearch || selectedType !== initialContentType) {
        setSearchParams(prev => {
          if (searchTerm) prev.set('search', searchTerm);
          else prev.delete('search');
          
          if (selectedType) prev.set('contentType', selectedType);
          else prev.delete('contentType');
          
          return prev;
        });
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, selectedType, initialSearch, initialContentType, setSearchParams]);

  // Helper icon for content type
  const getTypeIcon = (type) => {
    switch(type) {
      case 'VIDEO': return <PlayCircle className="h-4 w-4" />;
      case 'GUIDE': return <BookOpen className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <Container className="max-w-[1200px]">
        
        {/* Header & Search */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Health Library</h1>
            <p className="mt-2 text-base text-slate-600 max-w-xl">
              Empower yourself with medically-reviewed articles, expert wellness guides, and instructional videos.
            </p>
          </div>
          
          <div className="w-full md:w-80 relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full rounded-full border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm placeholder-slate-400 focus:border-[#398f8b] focus:outline-none focus:ring-1 focus:ring-[#398f8b]"
              placeholder="Search topics, conditions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedType('')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              selectedType === '' 
                ? 'bg-[#398f8b] text-white border-[#398f8b]' 
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            All Content
          </button>
          {contentTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border flex items-center gap-1.5 ${
                selectedType === type 
                  ? 'bg-[#398f8b] text-white border-[#398f8b]' 
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {getTypeIcon(type)}
              <span className="capitalize">{type.toLowerCase()}s</span>
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-6 rounded-md bg-red-50 p-4 border border-red-100">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse rounded-[12px] bg-white shadow-sm border border-slate-100 overflow-hidden h-80 flex flex-col">
                  <div className="h-40 w-full bg-slate-200"></div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="h-4 w-24 bg-slate-200 rounded mb-3"></div>
                      <div className="h-5 w-full bg-slate-200 rounded mb-2"></div>
                      <div className="h-5 w-2/3 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : contents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {contents.map((item) => (
                <article key={item._id} className="group flex flex-col rounded-[12px] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] border border-slate-100 transition-shadow hover:shadow-md overflow-hidden">
                  
                  <Link to={`/health-content/${item.slug}`} className="block relative h-48 w-full bg-slate-100 overflow-hidden">
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.title} 
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-300">
                        <FileText className="h-16 w-16" />
                      </div>
                    )}
                    
                    {/* Content Type Badge */}
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-md shadow-sm border border-slate-100/50 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      {getTypeIcon(item.contentType)}
                      <span className="capitalize">{item.contentType.toLowerCase()}</span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <Link to={`/health-content/${item.slug}`}>
                        <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#398f8b] transition-colors line-clamp-2">
                          {item.title}
                        </h2>
                      </Link>
                      <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                        {item.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs font-medium text-slate-500 border-t border-slate-100 pt-4">
                      <span>{new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{item.readTimeMinutes} min read</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[12px] bg-white py-20 px-4 shadow-sm border border-slate-100 text-center">
              <div className="rounded-full bg-slate-50 p-5 mb-5">
                <FileText className="h-10 w-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">No articles found</h3>
              <p className="mt-2 text-sm text-slate-500 max-w-[400px]">
                We couldn't find any health content matching your criteria. Try adjusting your search or category filters.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('');
                  setSearchParams({});
                }}
                className="mt-6 rounded-full border border-slate-200 px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              <button
                disabled={pagination.page === 1}
                onClick={() => fetchContent(searchTerm, selectedType, pagination.page - 1)}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="flex items-center px-2 text-sm text-slate-600">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                disabled={pagination.page === pagination.totalPages}
                onClick={() => fetchContent(searchTerm, selectedType, pagination.page + 1)}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
