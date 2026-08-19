import React from 'react';
import { Language } from '../types';
import { ModernIcon } from './ModernIcon';
import { MapPinned, Plane, Car, Sun, Compass, Navigation } from 'lucide-react';

interface NeighborhoodMapProps {
  language: Language;
}

export const NeighborhoodMap: React.FC<NeighborhoodMapProps> = ({ language }) => {
  const isEs = language === 'ES';

  const distances = [
    {
      name: { EN: 'Alhambra Palace & Generalife', ES: 'Palacio de la Alhambra y Generalife' },
      time: '12 min',
      category: isEs ? 'Patrimonio de la Humanidad UNESCO' : 'UNESCO World Heritage',
      icon: MapPinned
    },
    {
      name: { EN: 'Granada Historic Center & Albaicín', ES: 'Centro Histórico y Barrio del Albaicín' },
      time: '15 min',
      category: isEs ? 'Gastronomía y Cultura' : 'Dining & Culture',
      icon: Compass
    },
    {
      name: { EN: 'Sierra Nevada Ski Resort (Pradollano)', ES: 'Estación de Esquí de Sierra Nevada' },
      time: '35 min',
      category: isEs ? 'Deportes de Invierno' : 'Winter Skiing',
      icon: Sun
    },
    {
      name: { EN: 'Mediterranean Beaches (Costa Tropical)', ES: 'Playas de la Costa Tropical' },
      time: '45 min',
      category: isEs ? 'Navegación y Mar' : 'Mediterranean Beach',
      icon: Navigation
    },
    {
      name: { EN: 'Granada Airport (GRX)', ES: 'Aeropuerto de Granada (GRX)' },
      time: '20 min',
      category: isEs ? 'Vuelos Nacionales e Internacionales' : 'Domestic & Euro Flights',
      icon: Plane
    },
    {
      name: { EN: 'Malaga Airport (AGP)', ES: 'Aeropuerto Internacional de Málaga (AGP)' },
      time: '75 min',
      category: isEs ? 'Conexión Global Directa' : 'Global Hub Airport',
      icon: Plane
    }
  ];

  return (
    <section id="location" className="py-16 bg-stone-950 text-stone-100 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-stone-800">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
          <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4"   />
          <span>{isEs ? 'Ubicación Estratégica' : 'Prime Andalusian Location'}</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-stone-100">
          {isEs ? 'Entre la Nieve y el Mar' : 'Between Mountain Snow & Mediterranean Sea'}
        </h2>
        <p className="text-stone-300 text-sm sm:text-base font-light">
          {isEs
            ? 'Villas de Granada goza de una posición geográfica privilegiada en el sur de España.'
            : 'Uniquely positioned where you can ski Sierra Nevada powder in the morning and dine on Mediterranean beaches by afternoon.'}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {distances.map((d, idx) => {
          const IconComp = d.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500/40 transition-all duration-300 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono text-amber-400">
                  {d.category}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-bold font-mono border border-amber-500/30">
                  {d.time}
                </span>
              </div>
              <h3 className="font-serif font-bold text-lg text-stone-100 flex items-center gap-2">
                <IconComp className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{d.name[language]}</span>
              </h3>
            </div>
          );
        })}
      </div>

    </section>
  );
};
