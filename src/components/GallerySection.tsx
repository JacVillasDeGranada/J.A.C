import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { GalleryItem } from '../types';
import { ModernIcon } from './ModernIcon';
import { Images, X, ChevronLeft, ChevronRight, CalendarCheck, ZoomIn } from 'lucide-react';

interface GallerySectionProps {
  items: GalleryItem[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ items }) => {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [activeLightBoxIdx, setActiveLightBoxIdx] = useState<number | null>(null);

  const categories = ['Todas', 'Eventos', 'Obras', 'Parque', 'Asambleas', 'Salón Comunal', 'Navidad & Festival'];

  const filteredItems = items.filter((item) => {
    if (selectedCategory === 'Todas') return true;
    return item.category === selectedCategory;
  });

  const handlePrev = () => {
    if (activeLightBoxIdx === null) return;
    setActiveLightBoxIdx((prev) => (prev! === 0 ? filteredItems.length - 1 : prev! - 1));
  };

  const handleNext = () => {
    if (activeLightBoxIdx === null) return;
    setActiveLightBoxIdx((prev) => (prev! === filteredItems.length - 1 ? 0 : prev! + 1));
  };

  return (
    <section id="galeria" className="py-20 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
            Memorias Vecinales
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight">
            Galería Fotográfica Comunal
          </h2>
          <p className="text-stone-400 text-sm font-light">
            Recuerdos de nuestras asambleas, jornadas de trabajo comunitario, ferias y festividades en Villas de Granada.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-rose-500 text-stone-950 font-semibold shadow-md shadow-rose-500/20'
                  : 'bg-stone-900/80 text-stone-300 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Photo Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => setActiveLightBoxIdx(idx)}
              className="group relative rounded-3xl overflow-hidden border border-stone-800 bg-stone-900/80 backdrop-blur-xl h-72 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-3 left-3">
                <span className="text-[10px] font-bold text-rose-300 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-rose-500/30">
                  {photo.category}
                </span>
              </div>

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-xl bg-stone-950/80 text-rose-400">
                <ModernIcon icon={ZoomIn} size="sm" withBackground={false} className="w-4 h-4"   />
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-left space-y-1">
                <h3 className="font-serif text-base font-bold text-stone-100 group-hover:text-rose-300 transition-colors">
                  {photo.title}
                </h3>
                <p className="text-[11px] text-stone-400 flex items-center gap-1">
                  <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-3 h-3 text-amber-400"   />
                  <span>{photo.date}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full Screen Lightbox Modal */}
      {activeLightBoxIdx !== null && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/95 backdrop-blur-xl animate-fadeIn">
          
          <button
            onClick={() => setActiveLightBoxIdx(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-stone-900 text-stone-300 hover:text-stone-100 hover:bg-stone-800 z-50"
          >
            <ModernIcon icon={X} size="lg" withBackground={false} className="w-6 h-6"   />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-stone-900/80 text-stone-200 hover:bg-stone-800 hover:text-rose-400 z-50"
          >
            <ModernIcon icon={ChevronLeft} size="lg" withBackground={false} className="w-6 h-6"   />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-stone-900/80 text-stone-200 hover:bg-stone-800 hover:text-rose-400 z-50"
          >
            <ModernIcon icon={ChevronRight} size="lg" withBackground={false} className="w-6 h-6"   />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-4">
            <div className="rounded-2xl overflow-hidden max-h-[65vh] border border-stone-800 shadow-2xl">
              <img
                src={filteredItems[activeLightBoxIdx].imageUrl}
                alt={filteredItems[activeLightBoxIdx].title}
                className="max-h-[65vh] w-auto object-contain rounded-2xl"
              />
            </div>

            <div className="text-center space-y-1 max-w-xl">
              <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
                {filteredItems[activeLightBoxIdx].category}
              </span>
              <h3 className="font-serif text-xl font-bold text-stone-100">
                {filteredItems[activeLightBoxIdx].title}
              </h3>
              <p className="text-stone-400 text-xs font-light">
                {filteredItems[activeLightBoxIdx].description}
              </p>
            </div>
          </div>

        </div>,
        document.body
      )}
    </section>
  );
};
