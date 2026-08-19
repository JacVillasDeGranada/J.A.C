import React, { useState } from 'react';
import { Villa, Currency, Language } from '../types';
import { VillaCard } from './VillaCard';
import { ModernIcon } from './ModernIcon';
import { SlidersHorizontal, Sparkles, Landmark, Heart } from 'lucide-react';

interface VillaGridProps {
  villas: Villa[];
  currency: Currency;
  language: Language;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectVilla: (villa: Villa) => void;
  onQuickInquire: (villa: Villa) => void;
  showOnlyFavorites?: boolean;
}

export const VillaGrid: React.FC<VillaGridProps> = ({
  villas,
  currency,
  language,
  favoriteIds,
  onToggleFavorite,
  onSelectVilla,
  onQuickInquire,
  showOnlyFavorites = false
}) => {
  const isEs = language === 'ES';
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'size'>('featured');
  const [bedroomsFilter, setBedroomsFilter] = useState<number | 'all'>('all');

  // Filter villas
  let filtered = villas.filter((v) => {
    if (showOnlyFavorites && !favoriteIds.includes(v.id)) return false;
    if (bedroomsFilter !== 'all' && v.bedrooms < bedroomsFilter) return false;
    return true;
  });

  // Sort
  filtered.sort((a, b) => {
    if (sortBy === 'price_asc') return a.priceEUR - b.priceEUR;
    if (sortBy === 'price_desc') return b.priceEUR - a.priceEUR;
    if (sortBy === 'size') return b.builtSqM - a.builtSqM;
    return 0; // featured order
  });

  return (
    <section id="villas" className="py-16 bg-stone-950 text-stone-100 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header & Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-stone-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1">
            <ModernIcon icon={Landmark} size="sm" withBackground={false} className="w-4 h-4"   />
            <span>{showOnlyFavorites ? (isEs ? 'Tus Colecciones' : 'Your Collection') : (isEs ? 'Colección Exclusiva' : 'Exclusive Portfolio')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-100">
            {showOnlyFavorites
              ? (isEs ? 'Villas Guardadas' : 'Saved Estates')
              : (isEs ? 'Residencias Disponibles' : 'Featured Estates')}
          </h2>
          <p className="text-stone-400 text-sm mt-1">
            {isEs
              ? 'Diseño de arquitectura andaluza de lujo con certificación energética sostenible.'
              : 'Architectural masterpieces engineered for privacy, elegance, and eco-sustainability.'}
          </p>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Bedroom Quick Filter */}
          <div className="flex items-center bg-stone-900 border border-stone-800 rounded-xl p-1 text-xs">
            <span className="px-2.5 text-stone-400 font-medium">{isEs ? 'Dormitorios:' : 'Beds:'}</span>
            <button
              onClick={() => setBedroomsFilter('all')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${bedroomsFilter === 'all' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'}`}
            >
              {isEs ? 'Todos' : 'All'}
            </button>
            <button
              onClick={() => setBedroomsFilter(4)}
              className={`px-2.5 py-1 rounded-lg transition-colors ${bedroomsFilter === 4 ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'}`}
            >
              4+
            </button>
            <button
              onClick={() => setBedroomsFilter(5)}
              className={`px-2.5 py-1 rounded-lg transition-colors ${bedroomsFilter === 5 ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'}`}
            >
              5+
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center bg-stone-900 border border-stone-800 rounded-xl px-3 py-1.5 text-xs text-stone-300">
            <ModernIcon icon={SlidersHorizontal} size="sm" withBackground={false} className="w-3.5 h-3.5 mr-2 text-amber-400"   />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-stone-200 focus:outline-none cursor-pointer"
            >
              <option value="featured" className="bg-stone-900">{isEs ? 'Destacadas' : 'Featured'}</option>
              <option value="price_asc" className="bg-stone-900">{isEs ? 'Precio: Menor a Mayor' : 'Price: Low to High'}</option>
              <option value="price_desc" className="bg-stone-900">{isEs ? 'Precio: Mayor a Menor' : 'Price: High to Low'}</option>
              <option value="size" className="bg-stone-900">{isEs ? 'Superficie Construida' : 'Built Size'}</option>
            </select>
          </div>

        </div>
      </div>

      {/* Grid Content */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center border border-dashed border-stone-800 rounded-2xl bg-stone-900/40">
          <ModernIcon icon={Heart} size="sm" withBackground={false} className="w-10 h-10 text-stone-600 mx-auto mb-3"   />
          <h3 className="text-stone-200 font-serif text-lg font-semibold">
            {isEs ? 'No se encontraron villas con estos criterios' : 'No villas match the selected filters'}
          </h3>
          <p className="text-stone-400 text-sm mt-1 max-w-md mx-auto">
            {isEs
              ? 'Prueba a cambiar tus filtros de búsqueda o restablece para ver todas las residencias.'
              : 'Try adjusting your search keywords, bedroom filters, or reset selections.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((v) => (
            <VillaCard
              key={v.id}
              villa={v}
              currency={currency}
              language={language}
              isFavorite={favoriteIds.includes(v.id)}
              onToggleFavorite={onToggleFavorite}
              onSelectVilla={onSelectVilla}
              onQuickInquire={onQuickInquire}
            />
          ))}
        </div>
      )}

    </section>
  );
};
