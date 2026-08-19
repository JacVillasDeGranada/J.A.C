import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServicesConfig } from '../types';
import { ModernIcon } from '../components/ModernIcon';
import { CalendarCheck, ClipboardList, ScrollText, ArrowRight, ShieldCheck, Clock, CheckCircle2, Store, Info } from 'lucide-react';

interface ServicesPageProps {
  config?: ServicesConfig;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ config }) => {
  const servicesList = [
    {
      id: 'reserva',
      title: 'Reserva del Salón Comunal',
      description: 'Solicita el alquiler del salón para cumpleaños, recepciones, bautizos o asambleas de copropietarios con respuesta en 24 horas.',
      icon: CalendarCheck,
      color: 'amber',
      path: '/servicios/reserva',
      badge: 'Trámite Online',
      features: [
        config?.salonCapacity || 'Aforo máximo 120 personas',
        config?.salonHourlyRate || 'Sillas y mesas disponibles',
        'Sonido básico y tarima',
        'Formulario directo'
      ]
    },
    {
      id: 'calendario',
      title: 'Calendario de Disponibilidad',
      description: 'Consulta en tiempo real las fechas libres, ocupadas y pendientes de aprobación para la sede comunal.',
      icon: Clock,
      color: 'emerald',
      path: '/servicios/calendario',
      badge: 'Consulta en Vivo',
      features: ['Indicadores verde/naranja/rojo', 'Selección de horarios', 'Revisión por jornada', 'Sincronizado con JAC']
    },
    {
      id: 'pqrs',
      title: 'Atención de PQRS',
      description: 'Radica Peticiones, Quejas, Reclamos y Sugerencias ante la Junta de Acción Comunal con código único de seguimiento.',
      icon: ClipboardList,
      color: 'blue',
      path: '/servicios/pqrs',
      badge: 'Seguimiento por Código',
      features: ['Radicado PQRS-2026-XXXX', 'Categorías de mantenimiento', 'Respuestas de la JAC', 'Historial accesible']
    },
    {
      id: 'transparencia',
      title: 'Documentos & Transparencia',
      description: 'Consulta y descarga libremente actas de asamblea, estados de cuenta, estatutos comunales e informes presupuestales.',
      icon: ScrollText,
      color: 'purple',
      path: '/transparencia',
      badge: 'Acceso Público',
      features: ['Formatos PDF/DOCX', 'Filtro por año y tipo', 'Descarga directa', 'Estatutos Ley 2166']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Portal de Servicios' }]} />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          Atención al Ciudadano
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-100 tracking-tight">
          {config?.title || 'Portal de Servicios Comunitarios'}
        </h1>
        <p className="text-stone-400 text-sm font-light leading-relaxed">
          {config?.subtitle || 'Accede digitalmente a todos los trámites, reservas, radicación de documentos y solicitudes oficiales de Villas de Granada.'}
        </p>
      </div>

      {/* Salon Rules & Fees Banner */}
      {config && (
        <div className="p-6 sm:p-8 rounded-3xl bg-stone-900/80 border border-stone-800 space-y-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ModernIcon icon={Info} size="md" withBackground={false} className="w-5 h-5"   />
            </div>
            <div>
              <h3 className="font-serif font-bold text-stone-100 text-lg">Información de Tarifas y Normativa del Salón</h3>
              <p className="text-xs text-stone-400">{config.salonAddress}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800">
              <span className="text-[10px] uppercase font-bold text-amber-400">Capacidad Máxima</span>
              <p className="text-stone-200 font-semibold mt-1">{config.salonCapacity}</p>
            </div>
            <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800">
              <span className="text-[10px] uppercase font-bold text-emerald-400">Tarifa por Hora</span>
              <p className="text-stone-200 font-semibold mt-1">{config.salonHourlyRate}</p>
            </div>
            <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800">
              <span className="text-[10px] uppercase font-bold text-blue-400">Depósito de Garantía</span>
              <p className="text-stone-200 font-semibold mt-1">{config.salonDeposit}</p>
            </div>
          </div>
        </div>
      )}


      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesList.map((srv) => {
          const Icon = srv.icon;
          return (
            <Link
              key={srv.id}
              to={srv.path}
              className="group p-8 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-amber-500/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between text-left space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold text-amber-300 bg-stone-950 px-3 py-1 rounded-full border border-stone-800">
                    {srv.badge}
                  </span>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                    {srv.title}
                  </h2>
                  <p className="text-stone-400 text-xs sm:text-sm font-light mt-2 leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-2 text-xs text-stone-300">
                  {srv.features.map((feat, idx) => (
                    <p key={idx} className="flex items-center gap-1.5">
                      <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0"   />
                      <span>{feat}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-bold text-amber-400 group-hover:text-amber-300">
                <span>Ingresar al servicio</span>
                <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4 group-hover:translate-x-1 transition-transform"   />
              </div>
            </Link>
          );
        })}
      </div>

    </div>
  );
};
