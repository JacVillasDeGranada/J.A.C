import React from 'react';
import { Villa, Currency, Language } from '../types';
import { formatPrice } from '../data/villasData';
import { ModernIcon } from './ModernIcon';
import { Bed, Bath, Maximize2, TreeDeciduous, Heart, ArrowUpRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';

interface VillaCardProps {
  villa: Villa;
  currency: Currency;
  language: Language;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectVilla: (villa: Villa) => void;
  onQuickInquire: (villa: Villa) => void;
}

export const VillaCard: React.FC<VillaCardProps> = ({
  villa,
  currency,
  language,
  isFavorite,
  onToggleFavorite,
  onSelectVilla,
  onQuickInquire
}) => {
  const isEs = language === 'ES';

  const getStatusBadge = () => {
    switch (villa.status) {
      case 'available':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold backdrop-blur-md">
            <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
            {isEs ? 'Disponible' : 'Available'}
          </span>
        );
      case 'reserved':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-semibold backdrop-blur-md">
            <ModernIcon icon={Clock} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
            {isEs ? 'Reservada' : 'Reserved'}
          </span>
        );
      case 'custom_build':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-semibold backdrop-blur-md">
            <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
            {isEs ? 'Proyecto a Medida' : 'Custom Build'}
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="group bg-stone-900 rounded-2xl border border-stone-800 hover:border-amber-500/50 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-amber-950/20 transition-all duration-300 flex flex-col">
      
      {/* Image Header Container */}
      <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={() => onSelectVilla(villa)}>
        <img
          src={villa.heroImage}
          alt={villa.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <div>{getStatusBadge()}</div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(villa.id);
            }}
            className="p-2 rounded-full bg-stone-950/60 backdrop-blur-md border border-stone-700/80 text-stone-300 hover:text-amber-400 hover:bg-stone-900 transition-colors"
            title={isFavorite ? (isEs ? 'Quitar de favoritos' : 'Remove favorite') : (isEs ? 'Guardar villa' : 'Save villa')}
          >
            <ModernIcon icon={Heart} size="md" withBackground={false}  className={`w-4 h-4 ${isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
          </button>
        </div>

        {/* View Type Badge */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="px-2.5 py-1 rounded-lg bg-stone-950/80 backdrop-blur-md text-amber-300 text-[11px] font-medium border border-stone-800">
            {villa.viewType}
          </span>
        </div>

        {/* Lot Number */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="px-2 py-0.5 rounded-md bg-stone-900/90 text-stone-300 text-[11px] font-mono border border-stone-800">
            {isEs ? 'Parcela' : 'Plot'} #{villa.lotNumber}
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-baseline justify-between">
            <h3 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
              {villa.name}
            </h3>
            <span className="text-stone-400 text-xs font-light">
              {villa.builtSqM} m²
            </span>
          </div>
          <p className="text-stone-400 text-xs mt-1 line-clamp-1 font-light">
            {villa.subtitle}
          </p>
          <p className="text-stone-300 text-sm mt-2 line-clamp-2 leading-relaxed">
            {villa.description[language]}
          </p>
        </div>

        {/* Key Specs Row */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-800 text-stone-300 text-xs">
          <div className="flex items-center gap-1.5">
            <ModernIcon icon={Bed} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
            <span>{villa.bedrooms} {isEs ? 'Dorms' : 'Beds'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ModernIcon icon={Bath} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
            <span>{villa.bathrooms} {isEs ? 'Baños' : 'Baths'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ModernIcon icon={TreeDeciduous} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
            <span>{villa.plotSqM} m² {isEs ? 'Parcela' : 'Plot'}</span>
          </div>
        </div>

        {/* Footer Price & Action */}
        <div className="pt-1 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono text-stone-500 block">
              {isEs ? 'Precio Base' : 'Base Price'}
            </span>
            <span className="font-serif font-bold text-lg text-amber-300">
              {formatPrice(villa.priceEUR, currency)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelectVilla(villa)}
              className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold border border-stone-700 transition-colors flex items-center gap-1"
            >
              <span>{isEs ? 'Ver Villa' : 'Details'}</span>
              <ModernIcon icon={ArrowUpRight} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"   />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
