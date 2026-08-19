import React, { useState } from 'react';
import { ModernIcon } from './ModernIcon';
import { createPortal } from 'react-dom';
import { CommunityNews } from '../types';
import { Newspaper, CalendarCheck, UserRound, ArrowRight, X, Sparkles, Filter } from 'lucide-react';

interface NewsSectionProps {
  newsList: CommunityNews[];
  onOpenCreateNews?: () => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  newsList,
  onOpenCreateNews
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedNews, setSelectedNews] = useState<CommunityNews | null>(null);

  const categories = ['Todas', 'Junta Comunal', 'Mantenimiento', 'Eventos', 'Seguridad', 'Proyectos'];

  const filteredNews = newsList.filter((item) => {
    if (selectedCategory === 'Todas') return true;
    return item.category === selectedCategory;
  });

  return (
    <section id="noticias" className="py-20 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Informativo Vecinal
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight mt-2">
              Noticias & Novedades Comunitarias
            </h2>
            <p className="text-stone-400 text-sm font-light mt-1">
              Mantente al día con los comunicados oficiales, asambleas y proyectos de Villas de Granada.
            </p>
          </div>

          {onOpenCreateNews && (
            <button
              onClick={onOpenCreateNews}
              className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-800 text-xs font-semibold flex items-center gap-2 self-start md:self-auto transition-all"
            >
              <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
              <span>Publicar Noticia</span>
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <ModernIcon icon={Filter} size="sm" withBackground={false} className="w-4 h-4 text-stone-400 flex-shrink-0 mr-1"  />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-stone-950 font-semibold shadow-md shadow-amber-500/20'
                  : 'bg-stone-900/80 text-stone-300 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedNews(item)}
              className="group rounded-3xl bg-stone-900/60 border border-stone-800/90 hover:border-amber-500/40 overflow-hidden backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-stone-950">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                  
                  <span className="absolute top-3 left-3 text-[11px] font-bold text-amber-300 bg-stone-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/30">
                    {item.category}
                  </span>

                  {item.featured && (
                    <span className="absolute top-3 right-3 text-[10px] font-extrabold uppercase text-stone-950 bg-amber-400 px-2.5 py-0.5 rounded-full shadow-md">
                      Destacado
                    </span>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-4 text-[11px] text-stone-400">
                    <span className="flex items-center gap-1">
                      <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
                      {item.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <ModernIcon icon={UserRound} size="sm" withBackground={false} className="w-3.5 h-3.5 text-emerald-400"  />
                      {item.author}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-amber-300 transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-stone-400 text-xs leading-relaxed line-clamp-3 font-light">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <span className="text-xs font-semibold text-amber-400 group-hover:text-amber-300 flex items-center gap-1.5 transition-colors">
                  <span>Leer noticia completa</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"  />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Full News Reader Modal */}
      {selectedNews && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
            
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
            >
              <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"  />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                {selectedNews.category}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">
                {selectedNews.title}
              </h2>
              <div className="flex items-center gap-4 text-xs text-stone-400 pt-1">
                <span className="flex items-center gap-1">
                  <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
                  {selectedNews.date}
                </span>
                <span className="flex items-center gap-1">
                  <ModernIcon icon={UserRound} size="sm" withBackground={false} className="w-3.5 h-3.5 text-emerald-400"  />
                  {selectedNews.author}
                </span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden max-h-72">
              <img
                src={selectedNews.imageUrl}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-stone-300 text-sm leading-relaxed whitespace-pre-line font-light space-y-4">
              {selectedNews.content}
            </div>

            <div className="pt-4 border-t border-stone-800 flex justify-end">
              <button
                onClick={() => setSelectedNews(null)}
                className="px-5 py-2.5 rounded-xl bg-stone-800 text-stone-200 hover:bg-stone-700 text-xs font-semibold"
              >
                Cerrar Noticia
              </button>
            </div>

          </div>
        </div>,
        document.body
      )}
    </section>
  );
};
