import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LogoCoatOfArms } from './LogoCoatOfArms';
import { ModernIcon } from './ModernIcon';
import { Landmark, MapPinned, Phone, Mail, ShieldCheck, ExternalLink, Award, Lock } from 'lucide-react';
import { ContactConfig } from '../types';
import { SocialButtonsGroup, getTelUrl, getWhatsAppUrl, WhatsAppIcon } from './SocialIcons';

interface FooterProps {
  onOpenAIConcierge: () => void;
  onOpenAdminModal: () => void;
  contactConfig?: ContactConfig;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAIConcierge,
  onOpenAdminModal,
  contactConfig
}) => {
  const phone = contactConfig?.phone || '+57 313 3714155';
  const whatsappNumber = contactConfig?.whatsappNumber || '+57 313 3714155';
  const email = contactConfig?.email || 'villasdegranada2026@gmail.com';
  const address = contactConfig?.address || 'Calle 78 #111-51, Engativá, Bogotá, Colombia';

  // Discreet 4-click unlock sequence for admin panel
  const [clickCount, setClickCount] = useState(0);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleDiscreetAdminClick = () => {
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }

    const nextCount = clickCount + 1;

    if (nextCount >= 4) {
      setClickCount(0);
      onOpenAdminModal();
    } else {
      setClickCount(nextCount);
      // Reset clicks after 3.5 seconds of inactivity
      clickTimeoutRef.current = setTimeout(() => {
        setClickCount(0);
      }, 3500);
    }
  };

  useEffect(() => {
    return () => {
      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }
    };
  }, []);

  return (
    <footer className="bg-stone-950 border-t border-stone-800 text-stone-400 text-xs py-14 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute min-w-full min-h-full object-cover opacity-100"
          src="https://gumubebjnhqtxykkvuqw.supabase.co/storage/v1/object/sign/IMAGENES%20Y%20VIDEOS/Generar_video_basado_en_imagen_202608131906.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kZWRkZTUyYS02NTc2LTRjNjktOWJkZi0yMWRhNmNlMjAwZDQiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJJTUFHRU5FUyBZIFZJREVPUy9HZW5lcmFyX3ZpZGVvX2Jhc2Fkb19lbl9pbWFnZW5fMjAyNjA4MTMxOTA2Lm1wNCIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODY2NjYxOTUsImV4cCI6MTgxODIwMjE5NX0.8eFuZz3QaissnaM7ie4YOql6HcfzuOhk8eSuhuw04EM"
        />
        <div className="absolute inset-0 bg-stone-950/70" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 relative z-10">
        
        {/* Column 1: Brand, Identity & Social Media */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-3 group">
            <LogoCoatOfArms size="sm" />
            <div>
              <span className="font-serif text-lg font-bold text-stone-100 block group-hover:text-amber-300 transition-colors">
                Villas de Granada
              </span>
              <span className="text-[11px] text-amber-400 font-medium">
                Una comunidad que construimos entre todos.
              </span>
            </div>
          </Link>
          <p className="text-stone-400 text-xs leading-relaxed font-light">
            Plataforma oficial de la Junta de Acción Comunal de Villas de Granada en Bogotá, Engativá. Transparencia, reserva del salón comunal, directorio comercial y PQRS.
          </p>

          {/* Social Media Networks Row */}
          <div className="pt-2">
            <p className="text-[11px] font-semibold text-stone-300 mb-2 uppercase tracking-wider">
              Síguenos en Redes Sociales
            </p>
            <SocialButtonsGroup
              facebookUrl={contactConfig?.facebookUrl}
              tiktokUrl={contactConfig?.tiktokUrl}
              instagramUrl={contactConfig?.instagramUrl}
              youtubeUrl={contactConfig?.youtubeUrl}
              whatsappNumber={contactConfig?.whatsappNumber}
              size="sm"
            />
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-stone-200 text-sm">
            Navegación del Portal
          </h4>
          <ul className="space-y-2 text-stone-400 text-xs font-light">
            <li>
              <Link to="/" className="hover:text-amber-400 transition-colors">
                • Inicio
              </Link>
            </li>
            <li>
              <Link to="/nosotros" className="hover:text-amber-400 transition-colors">
                • Quiénes Somos / Junta Comunal
              </Link>
            </li>
            <li>
              <Link to="/noticias" className="hover:text-amber-400 transition-colors">
                • Noticias & Novedades
              </Link>
            </li>
            <li>
              <Link to="/servicios" className="hover:text-amber-400 transition-colors">
                • Portal de Servicios
              </Link>
            </li>
            <li>
              <Link to="/comercios" className="hover:text-amber-400 transition-colors">
                • Directorio Comercial
              </Link>
            </li>
            <li>
              <Link to="/servicios/reserva" className="hover:text-amber-400 transition-colors">
                • Reserva del Salón Comunal
              </Link>
            </li>
            <li>
              <Link to="/transparencia" className="hover:text-amber-400 transition-colors">
                • Portal de Transparencia
              </Link>
            </li>
            <li>
              <Link to="/galeria" className="hover:text-amber-400 transition-colors">
                • Galería Fotográfica
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="hover:text-amber-400 transition-colors">
                • Contacto & Atención
              </Link>
            </li>
            <li>
              <Link to="/ubicacion" className="hover:text-amber-400 transition-colors">
                • Ubicación Institucional
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Location & Contact */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-stone-200 text-sm">
            Sede Comunal & Contacto Directo
          </h4>
          <p className="flex items-start gap-2 text-stone-400">
            <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="text-amber-400 mt-0.5" />
            <span>Salón Comunal: {address}</span>
          </p>

          <a
            href={getTelUrl(phone)}
            className="flex items-center gap-2 text-stone-300 hover:text-emerald-400 transition-colors group"
            title="Llamar directamente"
          >
            <ModernIcon icon={Phone} size="sm" withBackground={false} className="text-emerald-400" />
            <span className="font-medium">{phone} (Llamada)</span>
          </a>

          <a
            href={getWhatsAppUrl(whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-semibold group"
            title="Escribir por WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
            <span>{whatsappNumber} (WhatsApp Directo)</span>
          </a>

          <p className="flex items-center gap-2 text-stone-400">
            <ModernIcon icon={Mail} size="sm" withBackground={false} className="text-blue-400" />
            <span>{email}</span>
          </p>

          <Link
            to="/ubicacion"
            className="inline-flex items-center gap-1.5 text-amber-400 hover:underline pt-1"
          >
            <span>Ver Ubicación e Indicaciones</span>
            <ModernIcon icon={ExternalLink} size="sm" withBackground={false} className="w-3 h-3"   />
          </Link>
        </div>

        {/* Column 4: Institutional Seal */}
        <div className="space-y-4 bg-stone-900/80 p-5 rounded-2xl border border-stone-800 text-center relative overflow-hidden">
          <div className="flex justify-center my-1">
            <LogoCoatOfArms size="lg" />
          </div>
          <h4 className="font-serif font-bold text-stone-100 text-sm flex items-center justify-center gap-1.5">
            <ModernIcon icon={ShieldCheck} size="sm" withBackground={false} className="text-emerald-400" />
            <span>Escudo Oficial JAC</span>
          </h4>
          <p className="text-[11px] text-stone-400 font-light leading-relaxed">
            Junta de Acción Comunal Villas de Granada. Personería Jurídica del IDPAC. Lema: <span className="text-amber-300 font-medium">Comunidad, Unidad y Fe</span>.
          </p>
          {/* Subtle Institutional Certification Tag (Secret 4-Click Access for Mesa Directiva) */}
          <div className="pt-1">
            <button
              onClick={handleDiscreetAdminClick}
              type="button"
              className="w-full py-1.5 px-3 text-amber-400 hover:text-amber-300 text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-default select-none outline-none border-none bg-transparent"
            >
              <Award className="w-3.5 h-3.5 text-amber-400/80" />
              <span>Certificación & Personería IDPAC</span>
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500 relative z-10">
        <p>© 2026 Junta de Acción Comunal Villas de Granada, Engativá, Bogotá. Todos los derechos reservados.</p>
        <p className="flex items-center gap-1">
          <span>Diseñado para la integración y desarrollo comunitario</span>
        </p>
      </div>
    </footer>
  );
};
