import React, { useState } from 'react';
import { ModernIcon } from '../components/ModernIcon';
import { Link } from 'react-router-dom';
import { CommunityNews } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Newspaper, CalendarCheck, UserRound, ArrowRight, Search, Filter, Sparkles } from 'lucide-react';

interface NewsPageProps {
  newsList: CommunityNews[];
  onOpenCreateNews?: () => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ newsList, onOpenCreateNews }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const categories = ['Todas', 'Junta Comunal', 'Mantenimiento', 'Eventos', 'Seguridad', 'Proyectos', 'Comunidad'];

  const filteredNews = newsList.filter((item) => {
    const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Noticias & Novedades' }]} />

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-left space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Informativo Comunal
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">
            Noticias & Novedades de Villas de Granada
          </h1>
          <p className="text-stone-400 text-sm font-light">
            Mantente al día con los comunicados oficiales, asambleas, mantenimientos de parques y eventos vecinales.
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

      {/* Search & Category Filter Bar */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <ModernIcon icon={Search} size="sm" withBackground={false} className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"  />
          <input
            type="text"
            placeholder="Buscar noticias por título, tema o palabra clave..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500/60 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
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
      </div>

      {/* News Cards Grid */}
      {filteredNews.length === 0 ? (
        <div className="p-12 rounded-3xl bg-stone-900/40 border border-stone-800 text-center space-y-2">
          <ModernIcon icon={Newspaper} size="sm" withBackground={false} className="w-10 h-10 text-stone-600 mx-auto"  />
          <p className="text-stone-300 font-semibold text-sm">No se encontraron noticias con ese criterio</p>
          <p className="text-stone-500 text-xs">Intenta buscando con otras palabras clave o cambiando la categoría seleccionada.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <Link
              key={item.id}
              to={`/noticias/${item.id}`}
              className="group rounded-3xl bg-stone-900/60 border border-stone-800/90 hover:border-amber-500/40 overflow-hidden backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between text-left"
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
            </Link>
          ))}
        </div>
      )}

    </div>
  );
};
