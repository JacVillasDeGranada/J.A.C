import React from 'react';
import { ModernIcon } from '../components/ModernIcon';
import { Link } from 'react-router-dom';
import { Course, CommunityNews, Comercio, TransparencyDocument, GalleryItem, SiteConfig } from '../types';
import { LogoCoatOfArms } from '../components/LogoCoatOfArms';
import {
  CalendarCheck,
  Store,
  MapPinned,
  ArrowRight,
  Newspaper,
  ScrollText,
  Images,
  ClipboardList,
  ShieldCheck,
  Landmark,
  Sparkles,
  UsersRound,
  Award,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';

interface HomePageProps {
  coursesList: Course[];
  newsList: CommunityNews[];
  comerciosList: Comercio[];
  transparencyDocs: TransparencyDocument[];
  galleryItems: GalleryItem[];
  siteConfig?: SiteConfig;
  onOpenAIConcierge: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  coursesList,
  newsList,
  comerciosList,
  transparencyDocs,
  galleryItems,
  siteConfig,
  onOpenAIConcierge,
}) => {
  // Teasers
  const featuredNews = newsList.slice(0, 3);
  const featuredComercios = comerciosList.filter(c => c.status === 'approved').slice(0, 3);

  const home = siteConfig?.home;
  const heroBadge = home?.heroBadge || 'J.A.C. Villas de Granada • Escudo Oficial';
  const heroTitle = home?.heroTitle || 'Villas de Granada';
  const heroSubtitle = home?.heroSubtitle || 'Una comunidad que construimos entre todos.';
  const heroDescription = home?.lema || 'Bienvenido al portal digital comunitario de Villas de Granada en Bogotá. Accede a la reserva del salón comunal, el directorio comercial de vecinos, radicación de PQRS, noticias y documentos oficiales.';

  const featuredDocs = transparencyDocs.slice(0, 3);
  const featuredGallery = galleryItems.slice(0, 4);

  return (
    <div className="space-y-12 pb-16 relative">
      {/* Full background video */}
      <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-25"
        >
          <source src="/Video_institucional_Villas_de_Granada.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-stone-950/75" />
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative z-10 pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5 text-left">
              {/* Institution Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200 text-xs font-semibold backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
                <span>{heroBadge}</span>
              </div>

              {/* Main Headline with high clarity & luminosity */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
                {heroTitle}
              </h1>

              {/* Paragraph Subtitle */}
              <p className="text-stone-200 text-base sm:text-lg max-w-2xl leading-relaxed font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                {heroDescription}
              </p>

              {/* Action Buttons Group */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/servicios/reserva"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/30 hover:shadow-amber-500/40 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 text-stone-950" />
                  <span>Reservar Salón Comunal</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4 text-stone-950" />
                </Link>
                <Link
                  to="/comercios"
                  className="px-6 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-white border border-stone-700 hover:border-amber-400/60 font-semibold text-sm flex items-center gap-2 transition-all backdrop-blur-md shadow-lg shadow-black/40"
                >
                  <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-amber-400" />
                  <span>Directorio Comercial</span>
                </Link>
                <Link
                  to="/ubicacion"
                  className="px-5 py-3.5 rounded-2xl bg-stone-900/70 hover:bg-stone-800/90 text-stone-200 hover:text-white border border-stone-700 font-medium text-sm flex items-center gap-2 transition-all backdrop-blur-md shadow-lg shadow-black/30"
                >
                  <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400" />
                  <span>Cómo Llegar</span>
                </Link>
              </div>

              {/* AI Concierge Teaser */}
              <div className="pt-2">
                <div 
                  onClick={onOpenAIConcierge}
                  className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/30 hover:border-amber-400/60 transition-all cursor-pointer flex items-center justify-between gap-4 backdrop-blur-xl group shadow-lg shadow-black/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/25 border border-amber-400/50 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                      <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-4 h-4 text-amber-300" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white drop-shadow-sm">¿Tienes dudas sobre trámites o eventos?</p>
                      <p className="text-[11px] text-stone-300 font-normal">Pregunta al Granada AI Concierge sobre disponibilidad, parque, o comercios.</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-300 underline underline-offset-4 group-hover:text-amber-200">
                    Consultar AI →
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column Glass Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border border-amber-500/40 bg-stone-950/40 backdrop-blur-md p-3 shadow-2xl group">
                <div className="relative h-[380px] sm:h-[440px] rounded-2xl overflow-hidden flex flex-col items-center justify-center bg-stone-950/40 p-6 text-center">
                  
                  {/* 3D Floating Coat of Arms */}
                  <div className="relative z-10 my-auto flex flex-col items-center transform group-hover:scale-105 transition-transform duration-700">
                    <LogoCoatOfArms size="2xl" variant="hero-crest" />
                    
                    <div className="mt-4 space-y-1 max-w-xs">
                      <p className="font-serif text-lg font-bold text-amber-200 tracking-wide drop-shadow-[0_2px_10px_rgba(245,158,11,0.4)]">
                        J.A.C. VILLAS DE GRANADA
                      </p>
                      <p className="text-[11px] text-stone-200 font-medium tracking-widest uppercase drop-shadow-sm">
                        Comunidad • Unidad • Fe
                      </p>
                    </div>
                  </div>

                  {/* Top Badge Overlay */}
                  <div className="absolute top-4 left-4 p-2.5 rounded-2xl bg-stone-950/90 backdrop-blur-md border border-stone-700 text-left space-y-0.5 z-20 shadow-lg">
                    <p className="text-[10px] text-amber-300 uppercase tracking-wider font-bold">Engativá, Bogotá</p>
                    <p className="text-[11px] font-bold text-white flex items-center gap-1">
                      <ModernIcon icon={Landmark} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400" />
                      <span>Cl. 78 #111-51</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMERCIOS DESTACADOS */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/20 px-3.5 py-1 rounded-full border border-emerald-400/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]">
              Economía Local
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-2 drop-shadow-md">
              Comercios Destacados de Vecinos
            </h2>
          </div>
          <Link
            to="/comercios"
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 hover:text-emerald-200 transition-colors"
          >
            <span>Ver todos los comercios</span>
            <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredComercios.map((store) => (
            <Link
              key={store.id}
              to={`/comercios/${store.id}`}
              className="group rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-emerald-500/50 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between space-y-4 text-left"
            >
              <div>
                <div className="relative h-40 rounded-2xl overflow-hidden mb-3 bg-stone-950">
                  <img
                    src={store.imageUrl}
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-bold text-emerald-200 bg-stone-950/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-emerald-400/40 shadow">
                    {store.category}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-white group-hover:text-emerald-300 transition-colors drop-shadow-sm">
                  {store.name}
                </h3>
                <p className="text-stone-300 text-xs line-clamp-2 font-normal mt-1 leading-relaxed">
                  {store.description}
                </p>
                <p className="text-stone-300 text-xs mt-2 flex items-center gap-1.5">
                  <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400" />
                  <span className="truncate font-medium">{store.address}</span>
                </p>
              </div>
              <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-xs font-bold text-emerald-300">
                <span>Ver información y teléfono</span>
                <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. GALERÍA PREVIEW */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-300 bg-rose-500/20 px-3.5 py-1 rounded-full border border-rose-400/40 shadow-[0_0_12px_rgba(244,63,94,0.2)]">
              Memorias Comunitarias
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-2 drop-shadow-md">
              Galería de Eventos & Obras
            </h2>
          </div>
          <Link
            to="/galeria"
            className="inline-flex items-center gap-2 text-xs font-bold text-rose-300 hover:text-rose-200 transition-colors"
          >
            <span>Ver galería completa</span>
            <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featuredGallery.map((item) => (
            <Link
              key={item.id}
              to="/galeria"
              className="group relative rounded-2xl overflow-hidden border border-stone-800 hover:border-rose-500/50 h-48 bg-stone-950 shadow-lg"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent opacity-90" />
              <p className="absolute bottom-3 left-3 right-3 text-xs font-bold text-white drop-shadow-md truncate text-left">
                {item.title}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. NOTICIAS DESTACADAS */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/20 px-3.5 py-1 rounded-full border border-amber-400/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
              Boletín Informativo
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-2 drop-shadow-md">
              Noticias Destacadas
            </h2>
          </div>
          <Link
            to="/noticias"
            className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors"
          >
            <span>Ver todas las noticias</span>
            <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredNews.map((item) => (
            <Link
              key={item.id}
              to={`/noticias/${item.id}`}
              className="group rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/50 overflow-hidden backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-stone-950">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                  <span className="absolute top-3 left-3 text-[10px] font-bold text-amber-200 bg-stone-950/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-400/40 shadow">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 space-y-2 text-left">
                  <p className="text-[11px] font-medium text-stone-300">{item.date} • {item.author}</p>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 drop-shadow-sm">
                    {item.title}
                  </h3>
                  <p className="text-stone-300 text-xs line-clamp-2 font-normal leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0 text-left">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
                  <span>Leer más</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5.5. CURSOS DEL SALÓN COMUNAL */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300 bg-blue-500/20 px-3.5 py-1 rounded-full border border-blue-400/40 shadow-[0_0_12px_rgba(59,130,246,0.2)]">
              Cursos y Actividades
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-2 drop-shadow-md">
              Salón Comunal
            </h2>
            <p className="text-stone-200 text-sm font-normal mt-2 max-w-2xl leading-relaxed">
              Conoce los cursos y talleres disponibles actualmente en nuestra sede. ¡Inscríbete!
            </p>
          </div>
        </div>

        {coursesList.filter(c => c.isActive).length === 0 ? (
          <div className="rounded-3xl border border-stone-800/80 p-12 text-center bg-stone-900/60 backdrop-blur-xl">
            <ModernIcon icon={Award} size="lg" variant="stone" className="mx-auto opacity-70" />
            <h3 className="font-serif text-lg font-bold text-white mt-4">Sin cursos activos</h3>
            <p className="text-stone-400 text-xs mt-1">En este momento no hay cursos programados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesList.filter(c => c.isActive).map((course) => (
              <div key={course.id} className="group rounded-3xl bg-stone-900/80 border border-stone-800 flex flex-col text-left hover:border-blue-500/50 transition-colors backdrop-blur-xl overflow-hidden shadow-xl">
                {course.imageUrl && (
                  <div className="relative h-48 overflow-hidden bg-stone-950">
                    <img src={course.imageUrl} alt={course.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/95 via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/25 border border-blue-400/50 flex items-center justify-center text-blue-300">
                      <ModernIcon icon={Award} size="lg" withBackground={false} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-white bg-stone-800 border border-stone-700 px-3 py-1 rounded-full shadow">
                      {course.rate}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-2 drop-shadow-sm">{course.name}</h3>
                  <p className="text-stone-300 text-xs font-normal mb-4 flex-grow leading-relaxed">{course.description}</p>
                  <div className="space-y-3 pt-4 border-t border-stone-800">
                    <div className="flex flex-col gap-1 text-stone-200 text-xs">
                      <div className="flex items-center gap-2">
                        <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400" />
                        <span className="font-bold text-emerald-300">
                          {course.startDate && course.endDate 
                            ? `Del ${new Date(course.startDate + 'T00:00:00').toLocaleDateString('es-CO')} al ${new Date(course.endDate + 'T00:00:00').toLocaleDateString('es-CO')}` 
                            : 'Fechas por definir'}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 pl-6">
                        <span className="text-stone-300 font-medium">
                          {(() => {
                            try {
                              const parsed = JSON.parse(course.schedule);
                              if (Array.isArray(parsed) && parsed.length > 0) {
                                return parsed.map(b => `${b.days?.map((d:string) => d.slice(0,3)).join(', ')}: ${b.openTime}-${b.closeTime}`).join(' | ');
                              }
                              return course.schedule;
                            } catch {
                              return course.schedule;
                            }
                          })()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-stone-200 text-xs">
                      <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-amber-400" />
                      <span>Inscripciones: <a href={`https://wa.me/57${course.contactNumber.replace(/\D/g,'').replace(/^57/, '')}`} target="_blank" rel="noreferrer" className="text-white font-bold hover:text-amber-300 transition-colors underline underline-offset-2">{course.contactNumber}</a></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 8. UBICACIÓN PREVIEW */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-stone-900/80 border border-stone-800 p-6 sm:p-8 backdrop-blur-xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-2xl">
          <div className="md:col-span-7 space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/20 px-3.5 py-1 rounded-full border border-amber-400/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
              Sede Institucional
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white drop-shadow-md">
              ¿Dónde estamos ubicados?
            </h2>
            <p className="text-stone-200 text-sm font-normal leading-relaxed">
              Calle 78 #111-51, Engativá, Bogotá. Cerca al Portal de la 80 y la Avenida Ciudad de Cali.
            </p>
            <div className="pt-2">
              <Link
                to="/ubicacion"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/25"
              >
                <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4 text-stone-950" />
                <span>Ver mapa de ubicación y cómo llegar</span>
                <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4 text-stone-950" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 rounded-2xl overflow-hidden border border-stone-700 h-52 bg-stone-950 relative shadow-xl">
            <iframe
              title="Sede Comunal Preview"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              src="https://maps.google.com/maps?q=4.7185,-74.1205&z=15&output=embed"
            />
          </div>
        </div>
      </section>

      {/* 2. PRESENTACIÓN BREVE (Nuestra Historia) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-stone-900/80 border border-stone-800 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/20 px-3.5 py-1 rounded-full border border-amber-400/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
                Sobre Nuestra Comunidad
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white drop-shadow-md">
                Un barrio tradicional con visión de futuro digital
              </h2>
              <p className="text-stone-200 text-sm leading-relaxed font-normal">
                Villas de Granada es un sector residencial emblemático de Engativá. Nuestra Junta de Acción Comunal velará siempre por la seguridad, el civismo, el deporte y el bienestar social de todas las familias.
              </p>
              <div className="pt-2">
                <Link
                  to="/nosotros"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/25"
                >
                  <span>Conocer nuestra historia</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4 text-stone-950" />
                </Link>
              </div>
            </div>
            <div className="md:col-span-4 flex justify-center">
              <div className="p-6 rounded-2xl bg-stone-950/90 border border-stone-700 text-center space-y-2 shadow-xl">
                <ModernIcon icon={Award} size="sm" withBackground={false} className="w-10 h-10 text-amber-400 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-white">JAC Personería Jurídica IDPAC</h3>
                <p className="text-xs text-stone-300 font-normal">Trabajando con transparencia por los parques, el salón comunal y la convivencia vecinal.</p>
              </div>
            </div>
          </div>
          {/* Metrics Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-stone-800">
            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 text-left">
              <p className="text-2xl sm:text-3xl font-black text-amber-300 font-serif drop-shadow-sm">2,500+</p>
              <p className="text-xs text-stone-300 mt-1 flex items-center gap-1.5 font-medium">
                <ModernIcon icon={UsersRound} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400" />
                <span>Residentes Activos</span>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 text-left">
              <p className="text-2xl sm:text-3xl font-black text-white font-serif drop-shadow-sm">35+</p>
              <p className="text-xs text-stone-300 mt-1 flex items-center gap-1.5 font-medium">
                <ModernIcon icon={Store} size="sm" withBackground={false} className="w-3.5 h-3.5 text-emerald-400" />
                <span>Comercios Vecinales</span>
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 text-left">
              <p className="text-2xl sm:text-3xl font-black text-white font-serif drop-shadow-sm">100%</p>
              <p className="text-xs text-stone-300 mt-1 flex items-center gap-1.5 font-medium">
                <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-3.5 h-3.5 text-blue-400" />
                <span>Reservas Digitales</span>
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 text-left">
              <p className="text-2xl sm:text-3xl font-black text-emerald-300 font-serif drop-shadow-sm">24/7</p>
              <p className="text-xs text-stone-300 mt-1 flex items-center gap-1.5 font-medium">
                <ModernIcon icon={ScrollText} size="sm" withBackground={false} className="w-3.5 h-3.5 text-emerald-400" />
                <span>Consulta PQRS y Documentos</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRANSPARENCIA PREVIEW */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-stone-900/80 border border-stone-800 p-6 sm:p-8 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/20 px-3.5 py-1 rounded-full border border-emerald-400/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]">
              Gestión Abierta
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white drop-shadow-md">
              Transparencia Institucional
            </h2>
            <p className="text-stone-200 text-sm max-w-xl font-normal leading-relaxed">
              Garantizamos el acceso público a las decisiones, informes de tesorería y normatividad interna.
            </p>
          </div>
          <Link
            to="/transparencia"
            className="px-6 py-3 rounded-2xl bg-stone-950 hover:bg-stone-800 text-emerald-300 border border-emerald-400/50 font-bold text-xs flex items-center gap-2 transition-colors whitespace-nowrap shadow-lg"
          >
            <ModernIcon icon={ScrollText} size="sm" withBackground={false} className="w-4 h-4" />
            <span>Ver Portal de Transparencia</span>
            <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. SERVICIOS DESTACADOS (Accesos Directos) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-300 bg-blue-500/20 px-3.5 py-1 rounded-full border border-blue-400/40 shadow-[0_0_12px_rgba(59,130,246,0.2)]">
            Trámites Digitales
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white drop-shadow-md">
            Servicios y Trámites Comunitarios
          </h2>
          <p className="text-stone-200 text-sm font-normal">
            Selecciona el trámite que deseas realizar de manera ágil y digital.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/servicios/reserva"
            className="group p-6 rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 text-left space-y-3 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/25 border border-amber-400/50 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
              <ModernIcon icon={CalendarCheck} size="lg" withBackground={false} className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 drop-shadow-sm">Reserva de Salón</h3>
            <p className="text-stone-300 text-xs font-normal leading-relaxed">Solicita el espacio comunal para cumpleaños, asambleas o reuniones familiares.</p>
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1 pt-2">
              <span>Ir a Reserva</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/servicios/calendario"
            className="group p-6 rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-emerald-500/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 text-left space-y-3 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/25 border border-emerald-400/50 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform">
              <ModernIcon icon={CalendarCheck} size="lg" withBackground={false} className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white group-hover:text-emerald-300 drop-shadow-sm">Calendario</h3>
            <p className="text-stone-300 text-xs font-normal leading-relaxed">Consulta las fechas disponibles, pendientes y reservadas en tiempo real.</p>
            <span className="text-xs font-bold text-emerald-300 flex items-center gap-1 pt-2">
              <span>Ver Disponibilidad</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/servicios/pqrs"
            className="group p-6 rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-blue-500/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 text-left space-y-3 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/25 border border-blue-400/50 flex items-center justify-center text-blue-300 group-hover:scale-110 transition-transform">
              <ModernIcon icon={ClipboardList} size="lg" withBackground={false} className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white group-hover:text-blue-300 drop-shadow-sm">Sistema PQRS</h3>
            <p className="text-stone-300 text-xs font-normal leading-relaxed">Radica peticiones, quejas, reclamos y sugerencias ante la junta con número de seguimiento.</p>
            <span className="text-xs font-bold text-blue-300 flex items-center gap-1 pt-2">
              <span>Radicar PQRS</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/transparencia"
            className="group p-6 rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-purple-500/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 text-left space-y-3 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/25 border border-purple-400/50 flex items-center justify-center text-purple-300 group-hover:scale-110 transition-transform">
              <ModernIcon icon={ScrollText} size="lg" withBackground={false} className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white group-hover:text-purple-300 drop-shadow-sm">Documentos JAC</h3>
            <p className="text-stone-300 text-xs font-normal leading-relaxed">Descarga actas de asamblea, informes de gestión, estatutos y presupuestos.</p>
            <span className="text-xs font-bold text-purple-300 flex items-center gap-1 pt-2">
              <span>Ver Documentos</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </section>

    </div>
  );
};
export default HomePage;
