import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Comercio } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ModernIcon } from '../components/ModernIcon';
import {
  Store,
  MapPinned,
  Phone,
  MessageCircle,
  Clock,
  ArrowLeft,
  ExternalLink,
  Truck,
  Instagram,
  Facebook,
  Share2
} from 'lucide-react';

interface ComercioDetailPageProps {
  comercios: Comercio[];
}

export const ComercioDetailPage: React.FC<ComercioDetailPageProps> = ({ comercios }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const store = comercios.find((c) => c.id === id);

  useEffect(() => {
    if (store) {
      document.title = `${store.name} - Directorio Comercial Villas de Granada`;
    }
  }, [store]);

  if (!store) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <ModernIcon icon={Store} size="sm" withBackground={false} className="w-16 h-16 text-stone-600 mx-auto"   />
        <h2 className="font-serif text-2xl font-bold text-stone-100">Comercio no encontrado</h2>
        <p className="text-stone-400 text-xs">El establecimiento solicitado no existe o no ha sido aprobado aún.</p>
        <Link
          to="/comercios"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-stone-950 font-bold text-xs"
        >
          <ModernIcon icon={ArrowLeft} size="sm" withBackground={false} className="w-4 h-4"   />
          <span>Volver al Directorio Comercial</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Comercios', path: '/comercios' },
          { label: store.name }
        ]}
      />

      {/* Back Button */}
      <button
        onClick={() => navigate('/comercios')}
        className="inline-flex items-center gap-2 text-xs text-stone-400 hover:text-emerald-400 transition-colors"
      >
        <ModernIcon icon={ArrowLeft} size="sm" withBackground={false} className="w-4 h-4"   />
        <span>Volver al Directorio Comercial</span>
      </button>

      {/* Hero Visual Card */}
      <div className="rounded-3xl bg-stone-900/80 border border-stone-800 p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
        
        <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-stone-950">
          <img
            src={store.imageUrl}
            alt={store.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
          
          <span className="absolute top-4 left-4 text-xs font-bold text-emerald-300 bg-stone-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-500/30">
            {store.category}
          </span>

          {store.deliveryAvailable && (
            <span className="absolute top-4 right-4 text-xs font-semibold text-stone-100 bg-stone-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-stone-800 flex items-center gap-1.5">
              <ModernIcon icon={Truck} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"   />
              <span>Servicio a Domicilio</span>
            </span>
          )}
        </div>

        {/* Info Header */}
        <div className="space-y-4">
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-100">
            {store.name}
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
            {store.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-800 text-xs text-stone-300">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-stone-950/60 border border-stone-800">
              <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4 text-amber-400 flex-shrink-0"   />
              <div>
                <p className="text-[10px] text-stone-500 font-semibold uppercase">Dirección</p>
                <p className="font-semibold text-stone-200">{store.address}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-stone-950/60 border border-stone-800">
              <ModernIcon icon={Clock} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400 flex-shrink-0"   />
              <div>
                <p className="text-[10px] text-stone-500 font-semibold uppercase">Horario</p>
                <p className="font-semibold text-stone-200">{store.schedule}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-stone-950/60 border border-stone-800">
              <ModernIcon icon={Phone} size="sm" withBackground={false} className="w-4 h-4 text-blue-400 flex-shrink-0"   />
              <div>
                <p className="text-[10px] text-stone-500 font-semibold uppercase">Teléfono de Contacto</p>
                <p className="font-semibold text-stone-200">{store.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-stone-950/60 border border-stone-800">
              <ModernIcon icon={MessageCircle} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400 flex-shrink-0"   />
              <div>
                <p className="text-[10px] text-stone-500 font-semibold uppercase">Pedidos WhatsApp</p>
                <p className="font-semibold text-stone-200">{store.whatsapp || 'No registrado'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          {store.whatsapp && (
            <a
              href={`https://wa.me/${store.whatsapp.replace(/\+/g, '')}?text=Hola,%20los%20contacté%20desde%20el%20portal%20comunitario%20Villas%20de%20Granada`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
            >
              <ModernIcon icon={MessageCircle} size="sm" withBackground={false} className="w-4 h-4"   />
              <span>Escribir por WhatsApp</span>
            </a>
          )}

          <a
            href={store.googleMapsUrl || 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8'}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
          >
            <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4"   />
            <span>📍 Cómo Llegar (Abrir en Google Maps)</span>
            <ModernIcon icon={ExternalLink} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
          </a>
        </div>

      </div>

      {/* Embedded Google Maps Box */}
      <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 space-y-4">
        <h3 className="font-serif text-xl font-bold text-stone-100 flex items-center gap-2">
          <ModernIcon icon={MapPinned} size="md" withBackground={false} className="w-5 h-5 text-amber-400"   />
          <span>Ubicación Interactiva</span>
        </h3>

        <div className="rounded-2xl overflow-hidden border border-stone-800 h-80 bg-stone-950">
          <iframe
            title={`Mapa ${store.name}`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src={`https://maps.google.com/maps?q=${store.latitude || 4.7185},${store.longitude || -74.1205}&z=16&output=embed`}
          />
        </div>
      </div>

    </div>
  );
};
