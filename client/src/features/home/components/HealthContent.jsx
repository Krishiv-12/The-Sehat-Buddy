import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, FileText } from 'lucide-react';
import { Container } from '../../../components/common/Container';
import { publicService } from '../../../services/publicService';

const getCategoryBadgeStyle = (category = '') => {
  const lower = category.toLowerCase();
  if (lower.includes('heart')) return 'text-rose-600 bg-rose-50';
  if (lower.includes('diabetes')) return 'text-blue-600 bg-blue-50';
  if (lower.includes('ortho')) return 'text-amber-700 bg-amber-50';
  return 'text-emerald-600 bg-emerald-50';
};

const estimateReadTime = (text = '') => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 180))} min read`;
};

export const HealthContent = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadArticles = async () => {
      try {
        const data = await publicService.getHealthContent({ limit: 4 });
        if (isMounted) {
          setArticles(data?.content || data?.contents || []);
        }
      } catch (err) {
        console.error('Failed to load health content', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadArticles();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="border-t border-slate-100 bg-slate-50/80 py-12 md:py-16">
      <Container>
        <div className="flex flex-row items-end justify-between mb-8 lg:mb-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#398f8b]">
              Wellness Journal
            </span>
            <h2 className="mt-1 text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#142c3d] sm:text-[26px]">
              Health Content & Tips
            </h2>
          </div>
          <Link
            to="/health-content"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#398f8b] hover:text-[#246c68] transition-colors group"
          >
            View All Articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse rounded-3xl bg-white border border-slate-100 overflow-hidden h-80 flex flex-col">
                <div className="aspect-[16/10] w-full bg-slate-200" />
                <div className="p-4 space-y-3">
                  <div className="h-4 w-24 rounded bg-slate-200" />
                  <div className="h-4 w-full rounded bg-slate-200" />
                  <div className="h-4 w-2/3 rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : articles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {articles.map((article) => {
              const imgSrc = article.featuredImage || article.imageUrl;
              const badgeClasses = getCategoryBadgeStyle(article.category);
              const readTime = article.readTimeMinutes
                ? `${article.readTimeMinutes} min read`
                : estimateReadTime(article.content);

              return (
                <Link
                  to={`/health-content/${article.slug}`}
                  key={article._id}
                  className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-[0_8px_30px_rgba(28,63,70,0.03)] hover:shadow-[0_20px_40px_-15px_rgba(28,63,70,0.12)] transition-all duration-300 cursor-pointer hover:-translate-y-1.5"
                >
                  <div className="w-full aspect-[16/10] bg-teal-50/50 overflow-hidden relative">
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={article.title}
                        loading="lazy"
                        width="600"
                        height="400"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#398f8b]/30">
                        <FileText className="h-12 w-12" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300" />
                  </div>

                  <div className="flex flex-col flex-1 p-4">
                    <div className={`inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider w-fit mb-2 ${badgeClasses}`}>
                      {article.category || 'Health'}
                    </div>

                    <h3 className="text-[15px] font-bold text-[#173b49] leading-snug line-clamp-3 group-hover:text-teal-600 transition-colors">
                      {article.title}
                    </h3>

                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Clock className="w-4 h-4" />
                        <span className="text-[12px] font-medium">{readTime}</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-teal-50 text-slate-400 group-hover:text-teal-600 transition-colors">
                        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" strokeWidth={2.5} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200/70 bg-white py-10 text-center">
            <p className="text-sm text-slate-500">
              No health articles published yet.{' '}
              <Link to="/health-content" className="font-semibold text-[#398f8b] hover:underline">
                Visit Health Library
              </Link>
            </p>
          </div>
        )}
      </Container>
    </section>
  );
};
