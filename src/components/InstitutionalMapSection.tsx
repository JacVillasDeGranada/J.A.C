import React from 'react';
import { LocationConfig } from '../types';
import { ModernIcon } from './ModernIcon';
import {
  MapPinned,
  Landmark,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Bus,
  ShieldCheck,
  Navigation,
  Compass
} from 'lucide-react';

interface InstitutionalMapSectionProps {
  config?: LocationConfig;
}

export const InstitutionalMapSection: React.FC<InstitutionalMapSectionProps> = ({ config }) => {
  const title = config?.title || '¿Dónde Estamos? • Salón Comunal';
  const subtitle = config?.subtitle || 'Visítanos en el corazón de Villas de Granada en la localidad de Engativá, Bogotá, Colombia.';
  const address = config?.address || 'Cl. 78 #111-51, Engativá, Bogotá, D.C., Colombia';
  const googleMapsUrl = config?.googleMapsUrl || 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8';
  const embedUrl = config?.googleMapsEmbedUrl || 'https://maps.google.com/maps?q=4.7185,-74.1205&z=16&output=embed';
  const coords = config?.coordinates || '4.7185° N, 74.1205° W (Bogotá)';

  return (
    <section id="ubicacion" className="py-20 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Ubicación Institucional
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight">
            {title}
          </h2>
          <p className="text-stone-400 text-sm font-light">
            {subtitle}
          </p>
        </div>

        {/* Content Layout: Left Map, Right Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Google Maps Interactive Embed */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-stone-800 bg-stone-900/80 p-3 shadow-2xl flex flex-col justify-between">
            <div className="relative h-[380px] sm:h-[440px] rounded-2xl overflow-hidden bg-stone-950">
              <iframe
                title="Sede Salón Comunal Villas de Granada Bogotá"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src={embedUrl}
              />
              
              {/* Overlay Badge */}
              <div className="absolute top-4 left-4 p-3 rounded-2xl bg-stone-950/85 backdrop-blur-md border border-stone-800 text-left space-y-0.5">
                <p className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">Sede Principal</p>
                <p className="text-xs font-bold text-stone-100 flex items-center gap-1.5">
                  <ModernIcon icon={Landmark} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"   />
                  <span>Salón Comunal Villas de Granada</span>
                </p>
              </div>
            </div>

            <div className="pt-3 px-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-stone-400">
                Coordenadas: {coords}
              </span>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20"
              >
                <ModernIcon icon={Navigation} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
                <span>📍 Abrir en Google Maps</span>
                <ModernIcon icon={ExternalLink} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
              </a>
            </div>
          </div>

          {/* Right Column: Address, Contact & Transport info */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Address & Office Hours Card */}
            <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-4 text-left">
              <h3 className="font-serif text-xl font-bold text-stone-100 flex items-center gap-2">
                <ModernIcon icon={MapPinned} size="md" withBackground={false} className="w-5 h-5 text-amber-400"   />
                <span>Atención Comunal</span>
              </h3>

              <div className="space-y-3 text-xs text-stone-300">
                <div className="p-3.5 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-1">
                  <p className="text-[11px] text-stone-400 uppercase font-semibold">Dirección Oficial</p>
                  <p className="font-bold text-stone-100 text-sm">{address}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-1">
                  <p className="text-[11px] text-stone-400 uppercase font-semibold flex items-center gap-1">
                    <ModernIcon icon={Clock} size="sm" withBackground={false} className="w-3 h-3 text-amber-400"   />
                    <span>Horario de Oficina de Atención</span>
                  </p>
                  <p className="text-stone-200">Lunes a Viernes: 8:00 a.m. - 12:00 p.m. / 2:00 p.m. - 5:00 p.m.</p>
                  <p className="text-stone-200">Sábados: 8:00 a.m. - 12:00 p.m.</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-0.5">
                    <p className="text-[10px] text-stone-400">Teléfono Oficina</p>
                    <p className="font-bold text-stone-100 flex items-center gap-1">
                      <ModernIcon icon={Phone} size="sm" withBackground={false} className="w-3 h-3 text-emerald-400"   />
                      <span>+57 313 3714155</span>
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-0.5">
                    <p className="text-[10px] text-stone-400">Correo JAC</p>
                    <p className="font-bold text-stone-100 flex items-center gap-1 truncate">
                      <ModernIcon icon={Mail} size="sm" withBackground={false} className="w-3 h-3 text-blue-400"   />
                      <span className="truncate">villasdegranada2026@gmail.com</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Limits Card */}
            {config && (
              <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-3 text-left">
                <h4 className="font-serif font-bold text-stone-100 text-base flex items-center gap-2">
                  <ModernIcon icon={Compass} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
                  <span>Límites del Barrio Villas de Granada</span>
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs text-stone-300 font-light">
                  <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800">
                    <span className="text-[10px] font-bold text-amber-400 block">Norte:</span>
                    <span>{config.limitsNorth}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800">
                    <span className="text-[10px] font-bold text-emerald-400 block">Sur:</span>
                    <span>{config.limitsSouth}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800">
                    <span className="text-[10px] font-bold text-blue-400 block">Oriente:</span>
                    <span>{config.limitsEast}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800">
                    <span className="text-[10px] font-bold text-purple-400 block">Occidente:</span>
                    <span>{config.limitsWest}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Transport & Access Card */}
            <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-3 text-left">
              <h4 className="font-serif font-bold text-stone-100 text-base flex items-center gap-2">
                <ModernIcon icon={Bus} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"   />
                <span>Rutas de Transporte & Acceso</span>
              </h4>

              <ul className="space-y-2 text-xs text-stone-300 font-light">
                {(config?.sitpRoutes || [
                  'Alimentador TransMilenio 1-1 y 1-2 desde Portal de la 80',
                  'Rutas SITP C101, T21, 14, 201B por la Calle 80 y Carrera 112',
                  'Rutas directas por Av. Ciudad de Cali'
                ]).map((route, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    <span>{route}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

