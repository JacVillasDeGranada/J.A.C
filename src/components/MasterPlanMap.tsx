import React, { useState } from 'react';
import { EstateLot, Villa, Currency, Language } from '../types';
import { MASTER_PLAN_LOTS, formatPrice } from '../data/villasData';
import { ModernIcon } from './ModernIcon';
import { MapPinned, Compass, Sun, Eye, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface MasterPlanMapProps {
  villas: Villa[];
  currency: Currency;
  language: Language;
  onSelectVilla: (villa: Villa) => void;
  onOpenInquiryForLot: (lotNumber: number) => void;
}

export const MasterPlanMap: React.FC<MasterPlanMapProps> = ({
  villas,
  currency,
  language,
  onSelectVilla,
  onOpenInquiryForLot
}) => {
  const isEs = language === 'ES';
  const [selectedLot, setSelectedLot] = useState<EstateLot>(MASTER_PLAN_LOTS[0]);

  // Find villa attached to selected lot if any
  const linkedVilla = villas.find((v) => v.lotNumber === selectedLot.lotNumber);

  return (
    <section id="masterplan" className="py-16 bg-stone-900 text-stone-100 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-stone-800">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
          <ModernIcon icon={Compass} size="sm" withBackground={false} className="w-4 h-4"   />
          <span>{isEs ? 'Plano Director Interactivo' : 'Interactive Estate Master Plan'}</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-stone-100">
          {isEs ? 'Mapa de la Finca & Orientación' : 'Master Plot Plan & Orientation'}
        </h2>
        <p className="text-stone-300 text-sm sm:text-base font-light">
          {isEs
            ? 'Haz clic en cada parcela para consultar la cota de elevación, orientación solar, m² edificables y disponibilidad en tiempo real.'
            : 'Click on any lot below to inspect elevation contours, sun path orientation, maximum buildable area, and linked villa specs.'}
        </p>
      </div>

      {/* Main Grid: Interactive Map SVG & Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SVG Interactive Canvas (8 Cols) */}
        <div className="lg:col-span-7 bg-stone-950 p-6 rounded-3xl border border-stone-800 shadow-2xl relative">
          
          <div className="flex items-center justify-between mb-4 text-xs font-mono text-stone-400">
            <div className="flex items-center gap-2">
              <ModernIcon icon={Sun} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
              <span>{isEs ? 'Orientación Sur-Oeste (Máxima Luz)' : 'South-West Solar Path'}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500 block"></span> {isEs ? 'Disponible' : 'Available'}</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-purple-500 block"></span> {isEs ? 'Reservada' : 'Reserved'}</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-stone-600 block"></span> {isEs ? 'Vendido' : 'Sold'}</span>
            </div>
          </div>

          {/* SVG Canvas Representation */}
          <div className="relative aspect-[4/3] w-full bg-stone-900/80 rounded-2xl border border-stone-800/80 overflow-hidden flex items-center justify-center p-2">
            
            {/* Background Contours Graphic */}
            <svg viewBox="0 0 800 500" className="w-full h-full">
              {/* Topo lines background */}
              <path d="M 50 100 Q 400 30 750 100" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="4,4" />
              <path d="M 50 200 Q 400 130 750 200" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="4,4" />
              <path d="M 50 300 Q 400 230 750 300" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="4,4" />
              <path d="M 50 400 Q 400 330 750 400" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="4,4" />

              {/* Central Driveway */}
              <path
                d="M 100 480 Q 300 300 700 80"
                fill="none"
                stroke="#52525b"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M 100 480 Q 300 300 700 80"
                fill="none"
                stroke="#d97706"
                strokeWidth="2"
                strokeDasharray="6,6"
              />

              {/* Render Lots as Interactive Hotspot Nodes */}
              {MASTER_PLAN_LOTS.map((lot) => {
                const isSelected = selectedLot.id === lot.id;
                let fillColor = '#52525b'; // default sold
                if (lot.status === 'available') fillColor = '#10b981'; // emerald
                if (lot.status === 'reserved') fillColor = '#a855f7'; // purple
                if (lot.status === 'custom_build') fillColor = '#0284c7'; // sky

                return (
                  <g key={lot.id} onClick={() => setSelectedLot(lot)} className="cursor-pointer group">
                    {/* Pulsing ring if selected */}
                    {isSelected && (
                      <circle
                        cx={lot.svgCoords.cx}
                        cy={lot.svgCoords.cy}
                        r={lot.svgCoords.r + 8}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2"
                        className="animate-ping opacity-75"
                      />
                    )}

                    {/* Outer Lot Circle */}
                    <circle
                      cx={lot.svgCoords.cx}
                      cy={lot.svgCoords.cy}
                      r={lot.svgCoords.r}
                      fill={fillColor}
                      fillOpacity={isSelected ? '0.9' : '0.6'}
                      stroke={isSelected ? '#f59e0b' : '#3f3f46'}
                      strokeWidth={isSelected ? '3' : '1.5'}
                      className="transition-all duration-300 group-hover:scale-110 transform origin-center"
                    />

                    {/* Lot Number Label */}
                    <text
                      x={lot.svgCoords.cx}
                      y={lot.svgCoords.cy + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                      className="pointer-events-none select-none"
                    >
                      #{lot.lotNumber}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Sierra Nevada View Indicator */}
            <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-800 text-[11px] text-amber-300 flex items-center gap-1.5">
              <ModernIcon icon={Eye} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"   />
              <span>{isEs ? 'Vista Sierra Nevada ➔' : 'Sierra Nevada Vista ➔'}</span>
            </div>
          </div>

          <p className="text-[11px] text-stone-500 mt-3 text-center">
            {isEs
              ? 'Haz clic sobre los círculos numerados para seleccionar cada parcela y consultar sus especificaciones.'
              : 'Click on numbered circles above to select and view specific plot characteristics.'}
          </p>
        </div>

        {/* Selected Lot Spec Inspector (5 Cols) */}
        <div className="lg:col-span-5 bg-stone-950 p-6 rounded-3xl border border-stone-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-stone-800 pb-4">
            <div>
              <span className="text-amber-400 text-xs font-mono uppercase tracking-wider block">
                {isEs ? 'Ficha de Parcela' : 'Plot Blueprint'}
              </span>
              <h3 className="font-serif text-2xl font-bold text-stone-100">
                {isEs ? 'Parcela' : 'Plot'} #{selectedLot.lotNumber}
              </h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
              selectedLot.status === 'available' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
              selectedLot.status === 'reserved' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-stone-800 text-stone-400'
            }`}>
              {selectedLot.status}
            </span>
          </div>

          {/* Specifications Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
              <span className="text-stone-500 text-[10px] uppercase font-mono block">{isEs ? 'Superficie Total' : 'Total Plot Area'}</span>
              <span className="text-stone-200 font-bold text-sm">{selectedLot.surfaceSqM} m²</span>
            </div>
            <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
              <span className="text-stone-500 text-[10px] uppercase font-mono block">{isEs ? 'Máximo Edificable' : 'Max Built Capacity'}</span>
              <span className="text-stone-200 font-bold text-sm">{selectedLot.maxBuiltSqM} m²</span>
            </div>
            <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
              <span className="text-stone-500 text-[10px] uppercase font-mono block">{isEs ? 'Altitud sobre Nivel Mar' : 'Elevation Altitude'}</span>
              <span className="text-stone-200 font-bold text-sm">{selectedLot.elevation} m</span>
            </div>
            <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
              <span className="text-stone-500 text-[10px] uppercase font-mono block">{isEs ? 'Orientación Principal' : 'Solar Orientation'}</span>
              <span className="text-amber-300 font-bold text-sm">{selectedLot.orientation}</span>
            </div>
          </div>

          {/* Linked Villa Box */}
          {linkedVilla ? (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-950/30 to-stone-900 border border-amber-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-amber-400 font-mono block">{isEs ? 'Villa Diseñada' : 'Assigned Villa'}</span>
                  <h4 className="font-serif font-bold text-stone-100 text-lg">{linkedVilla.name}</h4>
                </div>
                <span className="font-mono font-bold text-amber-300 text-sm">
                  {formatPrice(linkedVilla.priceEUR, currency)}
                </span>
              </div>
              <p className="text-stone-300 text-xs line-clamp-2">{linkedVilla.subtitle}</p>
              <button
                onClick={() => onSelectVilla(linkedVilla)}
                className="w-full py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md hover:bg-amber-400 transition-colors"
              >
                <span>{isEs ? 'Ver Detalles Completos de Villa' : 'View Villa Full Blueprint'}</span>
                <ModernIcon icon={ArrowUpRight} size="sm" withBackground={false} className="w-4 h-4"   />
              </button>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-3 text-center">
              <p className="text-stone-300 text-xs">
                {isEs
                  ? 'Esta parcela se encuentra disponible para un proyecto de arquitectura 100% personalizado.'
                  : 'This plot is ready for custom architectural layout & build.'}
              </p>
              <button
                onClick={() => onOpenInquiryForLot(selectedLot.lotNumber)}
                className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 font-semibold text-xs border border-stone-700 transition-colors"
              >
                {isEs ? 'Consultar Opciones para esta Parcela' : 'Inquire Custom Build on Plot'}
              </button>
            </div>
          )}

        </div>

      </div>

    </section>
  );
};
