import React from 'react';
import {
  ModernIcon
} from './ModernIcon';
import {
  CalendarCheck,
  Store,
  ScrollText,
  ClipboardList,
  Images,
  MapPinned,
  ArrowRight
} from 'lucide-react';

interface QuickAccessServicesProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenRegisterStore: () => void;
  onOpenNewPqrs: () => void;
}

export const QuickAccessServices: React.FC<QuickAccessServicesProps> = ({
  onNavigateSection,
  onOpenRegisterStore,
  onOpenNewPqrs
}) => {
  const services = [
    {
      id: 'salon',
      icon: CalendarCheck,
      title: 'Reservar Salón Comunal',
      description: 'Consulta disponibilidad en tiempo real, horarios y solicita tu reserva para eventos familiares o asambleas.',
      actionLabel: 'Ver Calendario',
      onClick: () => onNavigateSection('reservas'),
      badge: 'Disponibilidad Real',
      color: 'amber'
    },
    {
      id: 'comercio',
      icon: Store,
      title: 'Directorio Comercial',
      description: 'Apoya el comercio local. Encuentra panaderías, restaurantes, droguerías y servicios con domicilio y mapa.',
      actionLabel: 'Registrar Mi Negocio',
      onClick: onOpenRegisterStore,
      badge: '35+ Comercios',
      color: 'emerald'
    },
    {
      id: 'transparencia',
      icon: ScrollText,
      title: 'Portal de Transparencia',
      description: 'Descarga actas de asamblea, balances financieros, presupuestos aprobados y estatutos de la JAC.',
      actionLabel: 'Ver Documentos',
      onClick: () => onNavigateSection('transparencia'),
      badge: 'Documentos Oficiales',
      color: 'blue'
    },
    {
      id: 'pqrs',
      icon: ClipboardList,
      title: 'Radicar PQRS Vecinal',
      description: 'Escribe peticiones, quejas, reclamos o sugerencias con código de radicado para seguimiento en línea.',
      actionLabel: 'Radicar Solicitud',
      onClick: onOpenNewPqrs,
      badge: 'Atención JAC',
      color: 'purple'
    },
    {
      id: 'galeria',
      icon: Images,
      title: 'Galería de la Comunidad',
      description: 'Explora fotos de eventos, ferias de emprendimiento, remodelaciones e historia de Villas de Granada.',
      actionLabel: 'Ver Fotos',
      onClick: () => onNavigateSection('galeria'),
      badge: 'Fotos & Eventos',
      color: 'rose'
    },
    {
      id: 'ubicacion',
      icon: MapPinned,
      title: 'Sede Comunal & Ubicación',
      description: 'Conoce la dirección oficial (Cl. 78 #111-51), mapa interactivo, teléfonos de contacto y rutas de transporte.',
      actionLabel: 'Cómo Llegar',
      onClick: () => onNavigateSection('ubicacion'),
      badge: 'Google Maps',
      color: 'amber'
    }
  ];

  return (
    <section id="servicios" className="py-16 md:py-24 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Centro de Servicios Comunitarios
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight">
            Acceso rápido a trámites y vida vecinal
          </h2>
          <p className="text-stone-400 text-sm sm:text-base font-light">
            Todo lo que necesitas para interactuar con la comunidad de Villas de Granada en un solo lugar.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative rounded-3xl bg-stone-900/60 border border-stone-800/90 hover:border-amber-500/50 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <ModernIcon icon={Icon} size="lg" variant={item.color as any} />
                    <span className="text-[11px] font-semibold text-stone-400 bg-stone-950/80 px-2.5 py-1 rounded-full border border-stone-800">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-100 mb-2 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light mb-6">
                    {item.description}
                  </p>
                </div>

                <button
                  onClick={item.onClick}
                  className="w-full py-2.5 px-4 rounded-xl bg-stone-950 hover:bg-amber-500 hover:text-stone-950 text-stone-200 border border-stone-800 hover:border-amber-400 text-xs font-semibold flex items-center justify-center gap-2 transition-all group-hover:shadow-md"
                >
                  <span>{item.actionLabel}</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
