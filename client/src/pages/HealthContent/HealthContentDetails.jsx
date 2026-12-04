import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, ChevronLeft, Calendar, FileText, Tag, Share2 } from 'lucide-react';
import { publicService } from '../../services/publicService';
import { useSEO } from '../../hooks/useSEO';
import { Container } from '../../components/common/Container';

export default function HealthContentDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const data = await publicService.getHealthContentBySlug(slug);
        const c =
          (data && typeof data.content === 'object' && data.content !== null ? data.content : null) ||
          data?.data ||
          data;
        if (!c || !c._id) {
          throw new Error('Article not found');
        }
        setContent(c);
      } catch (err) {
        setError('Article not found or an error occurred.');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [slug]);

  const articleTitle = content ? content.title : 'Health Article';
  const articleDescription = content ? content.excerpt : 'Read health articles and guides on Sehat Buddy.';

  useSEO({
    title: content ? `${articleTitle} | Sehat Buddy` : 'Health Article | Sehat Buddy',
    description: articleDescription,
  });

  if (loading) {
    return (
      <div className="bg-white min-h-screen py-8">
        <Container className="max-w-[800px]">
          <div className="animate-pulse space-y-8 mt-8">
            <div className="h-10 w-3/4 bg-slate-200 rounded"></div>
            <div className="flex gap-4">
              <div className="h-4 w-32 bg-slate-200 rounded"></div>
              <div className="h-4 w-24 bg-slate-200 rounded"></div>
            </div>
            <div className="h-64 w-full bg-slate-200 rounded-xl"></div>
            <div className="space-y-4">
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-5/6 bg-slate-200 rounded"></div>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="bg-white min-h-screen py-20">
        <Container className="max-w-[800px] text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-6">
            <FileText className="h-8 w-8 text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Article Not Found</h2>
          <p className="mt-2 text-slate-600">{error}</p>
          <button 
            onClick={() => navigate('/health-content')}
            className="mt-8 rounded-full bg-[#398f8b] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#307c79] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#398f8b]"
          >
            Browse Health Library
          </button>
        </Container>
      </div>
    );
  }

  return (
    <article className="bg-white min-h-screen pb-16 pt-8">
      <Container className="max-w-[800px]">
        {/* Navigation */}
        <Link 
          to="/health-content" 
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-8 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Library
        </Link>

        {/* Article Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-[#398f8b] uppercase tracking-wide">
              {content.category || content.contentType || 'Health Guide'}
            </span>
            {content.tags?.map((tag, idx) => (
              <span key={idx} className="inline-flex items-center text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                <Tag className="h-3 w-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            {content.title}
          </h1>

          {content.excerpt && (
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              {content.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-teal-50 flex items-center justify-center text-[#398f8b] font-bold text-sm">
                  {(content.author?.name || content.authorId?.name || 'S').charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {content.author?.name || content.authorId?.name || 'Sehat Buddy Editorial'}
                  </p>
                  <div className="flex items-center gap-3 text-xs font-medium text-slate-500 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(content.publishedAt || content.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {content.readTimeMinutes || Math.max(1, Math.ceil(((content.content || content.body || '').trim().split(/\s+/).filter(Boolean).length) / 180))} min read
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: content.title,
                    url: window.location.href,
                  });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link copied to clipboard!');
                }
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
              title="Share Article"
            >
              <Share2 className="h-4 w-4" />
              Share
            </button>
          </div>
        </header>

        {/* Featured Image */}
        {(content.featuredImage || content.imageUrl) && (
          <figure className="mb-12">
            <img 
              src={content.featuredImage || content.imageUrl} 
              alt={content.title} 
              className="w-full h-auto max-h-[450px] object-cover rounded-xl shadow-sm"
            />
          </figure>
        )}

        {/* Article Body */}
        {/<[a-z][\s\S]*>/i.test(content.content || content.body || '') ? (
          <div
            className="max-w-none text-slate-700 text-[16.5px] leading-[1.8]
              [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#142c3d]
              [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#142c3d]
              [&_p]:mb-4
              [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2
              [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2
              [&_strong]:font-semibold [&_strong]:text-slate-900
              [&_a]:text-[#398f8b] [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: content.content || content.body }}
          />
        ) : (
          <div className="space-y-5 text-base md:text-lg leading-relaxed text-slate-700">
            {(content.content || content.body || '')
              .split(/\n+/)
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
          </div>
        )}
        
        {/* Related Articles */}
        {content.relatedArticles && content.relatedArticles.length > 0 && (
          <section className="mt-14 pt-10 border-t border-slate-100">
            <h3 className="text-xl font-bold text-[#142c3d] mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {content.relatedArticles.map((rel) => (
                <Link
                  key={rel._id}
                  to={`/health-content/${rel.slug}`}
                  className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all"
                >
                  <div className="aspect-[16/10] bg-teal-50 overflow-hidden">
                    {rel.featuredImage ? (
                      <img
                        src={rel.featuredImage}
                        alt={rel.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#398f8b]/30">
                        <FileText className="h-8 w-8" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#398f8b]">
                      {rel.category}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-[#398f8b] line-clamp-2">
                      {rel.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Footer actions */}
        <footer className="mt-14 pt-8 border-t border-slate-100 flex justify-center">
          <div className="bg-slate-50 rounded-xl p-6 text-center max-w-md w-full border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-2">Was this article helpful?</h3>
            <p className="text-sm text-slate-500 mb-4">Share it with friends and family.</p>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
              }}
              className="inline-flex items-center justify-center w-full gap-2 rounded-full bg-white border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              <Share2 className="h-4 w-4" />
              Copy Link to Share
            </button>
          </div>
        </footer>

      </Container>
    </article>
  );
}
