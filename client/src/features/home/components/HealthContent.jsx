import { Clock, ArrowRight } from 'lucide-react';
import { Container } from '../../../components/common/Container';

const articles = [
  {
    title: '5 Simple Steps for a Healthy Heart',
    category: 'Heart Health',
    categoryColor: 'text-rose-600',
    categoryBg: 'bg-rose-50',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    title: 'How to Manage Stress in Daily Life',
    category: 'Mental Health',
    categoryColor: 'text-blue-600',
    categoryBg: 'bg-blue-50',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    title: 'Immunity Boosting Foods you should eat',
    category: 'Nutrition',
    categoryColor: 'text-emerald-600',
    categoryBg: 'bg-emerald-50',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    title: 'Prenatal Care: Important Tips for Expecting Moms',
    category: 'Women Care',
    categoryColor: 'text-purple-600',
    categoryBg: 'bg-purple-50',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=600&h=400',
  },
];

export const HealthContent = () => {
  return (
    <section className="py-8 md:py-12 bg-white">
      <Container>
        <div className="flex flex-row items-center justify-between mb-8 lg:mb-10">
            <h2 className="text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#163a48] sm:text-[24px]">
              Health Content & Tips
            </h2>
          <button className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#398f8b] hover:text-[#2d7370] transition-colors group">
            View All Articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {articles.map((article, index) => (
            <div 
              key={index}
              className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_8px_30px_rgba(28,63,70,0.03)] hover:shadow-[0_20px_40px_-15px_rgba(28,63,70,0.12)] transition-all duration-300 cursor-pointer hover:-translate-y-2"
            >
              <div className="w-full aspect-[16/10] bg-slate-100 overflow-hidden relative">
                <img 
                  src={article.image} 
                  alt={article.title}
                  loading="lazy"
                  width="600"
                  height="400"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              
              <div className="flex flex-col flex-1 p-4">
                <div className={`inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider w-fit mb-2 ${article.categoryColor} ${article.categoryBg}`}>
                  {article.category}
                </div>
                
                <h3 className="text-[15px] font-bold text-[#173b49] leading-snug line-clamp-3 group-hover:text-teal-600 transition-colors">
                  {article.title}
                </h3>
                
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-[12px] font-medium">{article.readTime}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-teal-50 text-slate-400 group-hover:text-teal-600 transition-colors">
                    <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
