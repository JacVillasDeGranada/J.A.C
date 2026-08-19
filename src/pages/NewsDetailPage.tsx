import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CommunityNews } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ModernIcon } from '../components/ModernIcon';
import { CalendarCheck, UserRound, ArrowLeft, ArrowRight, Share2, Tag, Newspaper } from 'lucide-react';

interface NewsDetailPageProps {
  newsList: CommunityNews[];
}

export const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ newsList }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const newsItem = newsList.find((n) => n.id === id);

  useEffect(() => {
    if (newsItem) {
      document.title = `${newsItem.title} - Villas de Granada`;
    }
  }, [newsItem]);

  if (!newsItem) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <ModernIcon icon={Newspaper} size="sm" withBackground={false} className="w-16 h-16 text-stone-600 mx-auto"   />
        <h2 className="font-serif text-2xl font-bold text-stone-100">Noticia no encontrada</h2>
        <p className="text-stone-400 text-xs">La noticia que buscas no existe o ha sido despublicada.</p>
        <Link
          to="/noticias"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs"
        >
          <ModernIcon icon={ArrowLeft} size="sm" withBackground={false} className="w-4 h-4"   />
          <span>Volver a Noticias</span>
        </Link>
      </div>
    );
  }

  // Related news
  const relatedNews = newsList
    .filter((n) => n.id !== newsItem.id)
    .slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Noticias', path: '/noticias' },
          { label: newsItem.title }
        ]}
      />

      {/* Back Button */}
      <button
        onClick={() => navigate('/noticias')}
        className="inline-flex items-center gap-2 text-xs text-stone-400 hover:text-amber-400 transition-colors"
      >
        <ModernIcon icon={ArrowLeft} size="sm" withBackground={false} className="w-4 h-4"   />
        <span>Volver a la lista de noticias</span>
      </button>

      {/* Article Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-amber-300 bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/20">
            {newsItem.category}
          </span>
          {newsItem.featured && (
            <span className="text-[10px] font-extrabold uppercase text-stone-950 bg-amber-400 px-2.5 py-0.5 rounded-full">
              Destacado
            </span>
          )}
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-100 tracking-tight leading-tight">
          {newsItem.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400 pt-2 border-b border-stone-800/80 pb-4">
          <span className="flex items-center gap-1.5">
            <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
            <span>Publicado: {newsItem.date}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <ModernIcon icon={UserRound} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"   />
            <span>Autor: {newsItem.author}</span>
          </span>
        </div>
      </div>

      {/* Hero Image */}
      <div className="rounded-3xl overflow-hidden border border-stone-800 bg-stone-950 max-h-[480px] shadow-2xl">
        <img
          src={newsItem.imageUrl}
          alt={newsItem.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Content */}
      <article className="prose prose-invert max-w-none text-stone-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-light space-y-6 bg-stone-900/40 p-6 sm:p-10 rounded-3xl border border-stone-800/80 backdrop-blur-xl">
        <p className="font-normal text-stone-200 text-base sm:text-lg border-l-2 border-amber-400 pl-4 italic">
          {newsItem.excerpt}
        </p>

        <div>
          {newsItem.content}
        </div>
      </article>

      {/* Related Articles Section */}
      {relatedNews.length > 0 && (
        <div className="pt-10 border-t border-stone-800/80 space-y-6">
          <h3 className="font-serif text-xl font-bold text-stone-100">
            Otras noticias de interés
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={`/noticias/${item.id}`}
                className="group p-4 rounded-2xl bg-stone-900/60 border border-stone-800 hover:border-amber-500/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-amber-400">{item.category}</span>
                  <h4 className="font-serif text-xs font-bold text-stone-100 group-hover:text-amber-300 line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-stone-400 line-clamp-2 font-light">{item.excerpt}</p>
                </div>
                <span className="text-[11px] font-semibold text-amber-400 flex items-center gap-1 pt-3">
                  <span>Leer</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3 h-3"   />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
