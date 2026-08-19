import React from 'react';
import { ModernIcon } from './ModernIcon';
import { Language } from '../types';
import { AMENITIES_DATA } from '../data/villasData';
import { Sparkles, Wine, ShieldCheck, Dumbbell, Sun } from 'lucide-react';

interface AmenitiesSectionProps {
  language: Language;
}

export const AmenitiesSection: React.FC<AmenitiesSectionProps> = ({ language }) => {
  const isEs = language === 'ES';

  return (
    <section id="amenities" className="py-16 bg-stone-900 text-stone-100 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-stone-800">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
          <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-4 h-4"  />
          <span>{isEs ? 'Servicios Exclusivos para Residentes' : 'Five-Star Resident Amenities'}</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-stone-100">
          {isEs ? 'El Estilo de Vida Villas de Granada' : 'The Granada Resort Lifestyle'}
        </h2>
        <p className="text-stone-300 text-sm sm:text-base font-light">
          {isEs
            ? 'Instalaciones privadas de nivel de resort cinco estrellas diseñadas exclusivamente para los propietarios de la finca.'
            : 'Private resort-caliber amenities designed strictly for the owners and residents of Villas de Granada.'}
        </p>
      </div>

      {/* Grid of Amenities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {AMENITIES_DATA.map((amenity) => (
          <div
            key={amenity.id}
            className="group relative bg-stone-950 rounded-3xl border border-stone-800 hover:border-amber-500/50 overflow-hidden shadow-xl transition-all duration-300 flex flex-col md:flex-row"
          >
            <div className="md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden">
              <img
                src={amenity.image}
                alt={amenity.title[language]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-1/2 p-6 flex flex-col justify-center space-y-3">
              <h3 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                {amenity.title[language]}
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed">
                {amenity.description[language]}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
