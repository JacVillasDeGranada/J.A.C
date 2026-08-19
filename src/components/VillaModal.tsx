import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Villa, Currency, Language } from '../types';
import { formatPrice } from '../data/villasData';
import { ModernIcon } from './ModernIcon';
import { X, Bed, Bath, TreeDeciduous, Maximize2, ShieldCheck, SunMedium, CheckCircle, CalendarCheck, PhoneCall, Sparkles, Compass, Eye } from 'lucide-react';

interface VillaModalProps {
  villa: Villa | null;
  currency: Currency;
  language: Language;
  onClose: () => void;
  onBookInquiry: (villa: Villa) => void;
}

export const VillaModal: React.FC<VillaModalProps> = ({
  villa,
  currency,
  language,
  onClose,
  onBookInquiry
}) => {
  if (!villa) return null;

  const isEs = language === 'ES';
  const [selectedImg, setSelectedImg] = useState<string>(villa.heroImage);
  const [isVirtualTourActive, setIsVirtualTourActive] = useState<boolean>(false);
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([]);

  // Sample upgrade options
  const upgrades = [
    { id: 'solar_ext', name: { EN: '15kWh Battery Solar Storage Upgrade', ES: 'Baterías Solares Extra 15kWh' }, priceEUR: 24000 },
    { id: 'pool_heat', name: { EN: 'Infinity Pool Heat Pump & Covers', ES: 'Bomba Climatizadora y Cubierta para Piscina' }, priceEUR: 18000 },
    { id: 'wine_cellar', name: { EN: 'Climate Controlled Glass Bodega', ES: 'Cava Climatizada de Cristal' }, priceEUR: 32000 },
    { id: 'sauna_spa', name: { EN: 'Finnish Cedar Sauna & Cold Plunge', ES: 'Sauna Finlandesa de Cedro y Poza Fría' }, priceEUR: 28000 }
  ];

  const totalUpgradePriceEUR = selectedUpgrades.reduce((acc, uid) => {
    const found = upgrades.find((u) => u.id === uid);
    return acc + (found ? found.priceEUR : 0);
  }, 0);

  const finalPriceEUR = villa.priceEUR + totalUpgradePriceEUR;

  const toggleUpgrade = (id: string) => {
    if (selectedUpgrades.includes(id)) {
      setSelectedUpgrades(selectedUpgrades.filter((u) => u !== id));
    } else {
      setSelectedUpgrades([...selectedUpgrades, id]);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-stone-100">
        
        {/* Header Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-stone-950/70 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700 transition-colors"
          title="Close"
        >
          <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"   />
        </button>

        {/* Modal Main Scroll Container */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Top Hero / Gallery Showcase */}
          <div className="space-y-4">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 group">
              {isVirtualTourActive ? (
                /* Virtual 360 Interactive Simulation */
                <div className="w-full h-full relative flex items-center justify-center bg-stone-950 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
                    alt="360 Tour"
                    className="w-full h-full object-cover animate-pulse transition-transform duration-1000 scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-stone-950/40 backdrop-blur-[1px] flex flex-col items-center justify-center text-center p-4">
                    <ModernIcon icon={Compass} size="sm" withBackground={false} className="w-12 h-12 text-amber-400 animate-spin mb-2"   />
                    <span className="font-serif text-xl font-bold text-stone-100">
                      {isEs ? 'Simulación de Tour Virtual 360°' : '360° Interactive Virtual Tour'}
                    </span>
                    <p className="text-stone-300 text-xs mt-1 max-w-md">
                      {isEs
                        ? 'Explora de forma interactiva la distribución, orientación solar y vistas de la villa.'
                        : 'Pan and inspect architectural layout, solar lighting, and horizon panorama.'}
                    </p>
                    <button
                      onClick={() => setIsVirtualTourActive(false)}
                      className="mt-4 px-4 py-2 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs"
                    >
                      {isEs ? 'Volver a Galería' : 'Back to Gallery'}
                    </button>
                  </div>
                </div>
              ) : (
                <img
                  src={selectedImg}
                  alt={villa.name}
                  className="w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              )}

              {/* Virtual Tour Mode Toggle */}
              {!isVirtualTourActive && (
                <button
                  onClick={() => setIsVirtualTourActive(true)}
                  className="absolute bottom-4 right-4 z-10 px-4 py-2 rounded-xl bg-stone-950/80 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-semibold hover:bg-stone-900 transition-colors flex items-center gap-2 shadow-lg"
                >
                  <ModernIcon icon={Eye} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
                  <span>{isEs ? 'Vista 360° Virtual' : 'Interactive 360° View'}</span>
                </button>
              )}
            </div>

            {/* Gallery Thumbnails */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
              {[villa.heroImage, ...villa.gallery].map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedImg(img);
                    setIsVirtualTourActive(false);
                  }}
                  className={`relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    selectedImg === img && !isVirtualTourActive
                      ? 'border-amber-500 scale-105 shadow-md'
                      : 'border-stone-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Title & Overview Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left 2 Cols: Details & Customizations */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-amber-400 text-xs font-medium uppercase tracking-widest mb-1">
                  <span>{isEs ? 'Parcela' : 'Plot'} #{villa.lotNumber} • {villa.viewType}</span>
                </div>
                <h2 className="font-serif text-3xl font-bold text-stone-100">{villa.name}</h2>
                <p className="text-stone-400 text-sm italic mt-0.5">{villa.subtitle}</p>
              </div>

              {/* Key Specs Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-stone-950 p-4 rounded-2xl border border-stone-800">
                <div>
                  <span className="text-[10px] text-stone-500 uppercase font-mono block">{isEs ? 'Construido' : 'Built Area'}</span>
                  <span className="text-stone-200 font-serif font-bold text-base">{villa.builtSqM} m²</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 uppercase font-mono block">{isEs ? 'Parcela' : 'Plot Size'}</span>
                  <span className="text-stone-200 font-serif font-bold text-base">{villa.plotSqM} m²</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 uppercase font-mono block">{isEs ? 'Dormitorios' : 'Bedrooms'}</span>
                  <span className="text-stone-200 font-serif font-bold text-base">{villa.bedrooms}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 uppercase font-mono block">{isEs ? 'Rentabilidad Estimada' : 'Est. Yield'}</span>
                  <span className="text-emerald-400 font-serif font-bold text-base">{villa.estimatedRentalYieldPercent}% p.a.</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-stone-200">
                  {isEs ? 'Descripción de la Residencia' : 'Estate Overview'}
                </h3>
                <p className="text-stone-300 text-sm leading-relaxed font-light">
                  {villa.description[language]}
                </p>
              </div>

              {/* Key Features List */}
              <div className="space-y-3">
                <h3 className="font-serif text-lg font-semibold text-stone-200">
                  {isEs ? 'Equipamiento & Detalles' : 'Exclusive Features & Finishes'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
                  {villa.keyFeatures[language].map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-950/60 border border-stone-800">
                      <ModernIcon icon={CheckCircle} size="sm" withBackground={false} className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"   />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom Package Upgrades Simulator */}
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                    <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-4 h-4"   />
                    <span>{isEs ? 'Personaliza tu Villa (Opciones Adicionales)' : 'Custom Upgrade Packages'}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {upgrades.map((u) => {
                    const isChecked = selectedUpgrades.includes(u.id);
                    return (
                      <div
                        key={u.id}
                        onClick={() => toggleUpgrade(u.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                          isChecked
                            ? 'bg-amber-500/10 border-amber-500 text-amber-200'
                            : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            className="rounded accent-amber-500 w-4 h-4"
                          />
                          <span className="font-medium">{u.name[language]}</span>
                        </div>
                        <span className="font-mono text-amber-400 font-bold">
                          +{formatPrice(u.priceEUR, currency)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Col: Price Summary & Instant Action Card */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-gradient-to-b from-stone-950 to-stone-900 border border-amber-500/30 space-y-6 sticky top-4">
                
                {/* Price Display */}
                <div>
                  <span className="text-stone-400 text-xs uppercase font-mono tracking-wider block">
                    {isEs ? 'Inversión Total Estimada' : 'Total Investment Price'}
                  </span>
                  <div className="font-serif text-3xl font-bold text-amber-300 mt-1">
                    {formatPrice(finalPriceEUR, currency)}
                  </div>
                  {selectedUpgrades.length > 0 && (
                    <span className="text-[11px] text-amber-400/80 font-mono block mt-1">
                      {isEs ? 'Incluye ' : 'Includes '} {selectedUpgrades.length} {isEs ? 'opciones personalizadas' : 'custom upgrades'}
                    </span>
                  )}
                </div>

                {/* Primary CTA Buttons */}
                <div className="space-y-3 pt-2">
                  <button
                    onClick={() => {
                      onClose();
                      onBookInquiry(villa);
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-sm shadow-lg border border-amber-400/30 transition-all flex items-center justify-center gap-2"
                  >
                    <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4"   />
                    <span>{isEs ? 'Solicitar Cita de Visita' : 'Schedule Private Viewing'}</span>
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onBookInquiry(villa);
                    }}
                    className="w-full py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium text-xs border border-stone-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <ModernIcon icon={PhoneCall} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"   />
                    <span>{isEs ? 'Hablar con Asesor' : 'Request Sales Brochure'}</span>
                  </button>
                </div>

                {/* Guarantees */}
                <div className="pt-4 border-t border-stone-800 space-y-2 text-[11px] text-stone-400">
                  <div className="flex items-center gap-2">
                    <ModernIcon icon={ShieldCheck} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"   />
                    <span>{isEs ? 'Garantía Estructural de 10 Años' : '10-Year Master Structural Warranty'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ModernIcon icon={SunMedium} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
                    <span>{isEs ? 'Certificado Passivhaus A+' : 'Passivhaus A+ Eco Certified'}</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </div>,
    document.body
  );
};
