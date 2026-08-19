import React from 'react';
import { ModernIcon } from './ModernIcon';
import {
  MapPinned,
  CalendarCheck,
  Store,
  UsersRound,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  ArrowRight,
  Landmark,
  FileText
} from 'lucide-react';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenAIConcierge: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateSection,
  onOpenAIConcierge
}) => {
  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Decorative Mesh Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-amber-600/15 via-emerald-600/10 to-transparent blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Institution Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium backdrop-blur-md">
              <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400 animate-spin"   style={{ animationDuration: '6s' }} />
              <span>Junta de Acción Comunal Engativá • Portal Oficial</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-100 tracking-tight leading-[1.15]">
              Villas de Granada <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200">
                Una comunidad que construimos entre todos.
              </span>
            </h1>

            {/* Paragraph Subtitle */}
            <p className="text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed font-light">
              Bienvenido al portal digital comunitario de <strong className="font-medium text-stone-100">Villas de Granada en Bogotá</strong>.
              Accede de forma transparente a la reserva del salón comunal, el directorio comercial de nuestros vecinos, radicación de PQRS, noticias y documentos oficiales.
            </p>

            {/* Action Buttons Group */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigateSection('reservas')}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-semibold text-sm shadow-[0_4px_14px_rgba(245,158,11,0.3),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[0_6px_20px_rgba(245,158,11,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)] flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-1"
              >
                <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} />
                <span>Reservar Salón Comunal</span>
                <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"   />
              </button>

              <button
                onClick={() => onNavigateSection('comercios')}
                className="px-6 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-stone-100 border border-stone-800 hover:border-amber-500/50 font-semibold text-sm flex items-center gap-2 transition-all duration-300 backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_14px_rgba(245,158,11,0.15)]"
              >
                <ModernIcon icon={Store} size="sm" withBackground={false} className="text-amber-400" />
                <span>Directorio Comercial</span>
              </button>

              <button
                onClick={() => onNavigateSection('ubicacion')}
                className="px-5 py-3.5 rounded-2xl bg-stone-900/50 hover:bg-stone-800/80 text-stone-300 border border-stone-800 hover:border-emerald-500/30 font-medium text-sm flex items-center gap-2 transition-all duration-300 backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_14px_rgba(16,185,129,0.1)]"
              >
                <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="text-emerald-400" />
                <span>Cómo Llegar</span>
              </button>
            </div>

            {/* AI Assistant Banner snippet */}
            <div className="pt-4">
              <div 
                onClick={onOpenAIConcierge}
                className="p-4 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-500/50 transition-all cursor-pointer flex items-center justify-between gap-4 backdrop-blur-xl group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-700/30 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] group-hover:scale-110 transition-all duration-300">
                    <ModernIcon icon={Sparkles} size="sm" withBackground={false} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-stone-200">¿Tienes dudas sobre trámites o eventos?</p>
                    <p className="text-[11px] text-stone-400">Pregunta al Granada AI Concierge sobre disponibilidad, parque, o comercios.</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-amber-400 underline underline-offset-4 group-hover:text-amber-300">
                  Consultar AI →
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Glass Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-stone-800 bg-stone-900/80 backdrop-blur-xl p-3 shadow-2xl group">
              <div className="relative h-[380px] sm:h-[440px] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80"
                  alt="Salón Comunal y Parque Villas de Granada"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
                
                {/* Floating Badge Overlay 1 */}
                <div className="absolute top-4 left-4 p-3 rounded-2xl bg-stone-950/80 backdrop-blur-md border border-stone-800 text-left space-y-0.5">
                  <p className="text-[11px] text-stone-400 uppercase tracking-wider font-semibold">Sede Comunal</p>
                  <p className="text-xs font-bold text-stone-100 flex items-center gap-1.5">
                    <ModernIcon icon={Landmark} size="sm" withBackground={false} className="text-amber-400" />
                    <span>Cl. 78 #111-51, Engativá</span>
                  </p>
                </div>

                {/* Floating Badge Overlay 2 */}
                <div className="absolute bottom-4 right-4 p-3 rounded-2xl bg-stone-950/80 backdrop-blur-md border border-amber-500/30 text-right space-y-0.5">
                  <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 justify-end">
                    <ModernIcon icon={ShieldCheck} size="sm" withBackground={false} />
                    <span>100% Transparente</span>
                  </p>
                  <p className="text-xs font-bold text-stone-200">Gestión JAC 2026</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Live Metrics Stats Counter Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-stone-800/80">
          <div className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 hover:border-stone-700/80 hover:bg-stone-800/50 backdrop-blur-md text-left transition-all duration-300 hover:shadow-lg">
            <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-serif">2,500+</p>
            <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
              <ModernIcon icon={UsersRound} size="sm" withBackground={false} className="text-amber-500" />
              <span>Residentes Activos</span>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 hover:border-stone-700/80 hover:bg-stone-800/50 backdrop-blur-md text-left transition-all duration-300 hover:shadow-lg">
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-100 font-serif">35+</p>
            <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
              <ModernIcon icon={Store} size="sm" withBackground={false} className="text-emerald-400" />
              <span>Comercios Vecinales</span>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 hover:border-stone-700/80 hover:bg-stone-800/50 backdrop-blur-md text-left transition-all duration-300 hover:shadow-lg">
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-100 font-serif">100%</p>
            <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
              <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="text-blue-400" />
              <span>Reservas Digitales</span>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 hover:border-stone-700/80 hover:bg-stone-800/50 backdrop-blur-md text-left transition-all duration-300 hover:shadow-lg">
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-serif">24/7</p>
            <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
              <ModernIcon icon={FileText} size="sm" withBackground={false} className="text-emerald-400" />
              <span>Consulta PQRS y Documentos</span>
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => onNavigateSection('servicios')}
            className="flex flex-col items-center gap-1 text-xs text-stone-400 hover:text-amber-400 transition-colors group"
          >
            <span>Descubre nuestra comunidad</span>
            <ModernIcon icon={ChevronDown} size="sm" withBackground={false} className="w-4 h-4 animate-bounce text-amber-400 group-hover:scale-125 transition-transform"   />
          </button>
        </div>

      </div>
    </section>
  );
};
