import React, { useState } from 'react';
import { ModernIcon } from './ModernIcon';
import { createPortal } from 'react-dom';
import { LogoCoatOfArms } from './LogoCoatOfArms';
import { AboutConfig } from '../types';
import {
  UsersRound,
  Award,
  ShieldCheck,
  Landmark,
  CheckCircle2,
  Church,
  Smile,
  Sparkles,
  BookOpen,
  CalendarCheck,
  Phone,
  Mail,
  ScrollText,
  X,
  UserCheck,
  Trees,
  Briefcase,
  Layers,
  Info,
  Clock,
  MapPinned,
  MapPin
} from 'lucide-react';

interface AboutSectionProps {
  config?: AboutConfig;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config }) => {
  const [activeTab, setActiveTab] = useState<'historia' | 'directiva' | 'pilares' | 'escudo'>('historia');
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Dynamic or default Directiva
  const membersList = config?.directivaMembers || [
    {
      id: 'd1',
      role: 'PRESIDENTE',
      name: 'MARCO FIDEL VELANDIA CESPEDES',
      email: 'villasdegranada2026@gmail.com',
      phone: '+57 310 222 3344',
      photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      bio: 'Representación legal y coordinación general de proyectos de infraestructura y gestión ante la Alcaldía Local de Engativá.'
    },
    {
      id: 'd2',
      role: 'VICEPRESIDENTE',
      name: 'GERARDO AGUILERA GAMBOA',
      email: 'villasdegranada2026@gmail.com',
      phone: '+57 315 888 9900',
      photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
      bio: 'Especialista en infraestructura física y enlace directo con la comunidad y comités de trabajo.'
    },
    {
      id: 'd3',
      role: 'TESORERO',
      name: 'FLOR MARINA PARRA PÁEZ',
      email: 'villasdegranada2026@gmail.com',
      phone: '+57 318 777 1122',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      bio: 'Administración transparente de recursos comunales, fondos del salón comunal y presupuestos.'
    },
    {
      id: 'd4',
      role: 'SECRETARIO',
      name: 'VIVIANA ANDREA ARISTIZABAL OVALLE',
      email: 'villasdegranada2026@gmail.com',
      phone: '+57 312 444 5566',
      photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
      bio: 'Custodia del libro de afiliados, archivo documental, actas y atención institucional a residentes.'
    },
    {
      id: 'd5',
      role: 'FISCAL',
      name: 'MARTHA SVANY BUENO M',
      email: 'villasdegranada2026@gmail.com',
      phone: '+57 313 555 7788',
      photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      bio: 'Control fiscal, vigilancia de la gestión administrativa y revisión de estados financieros de la Junta.'
    }
  ];


  // Comisiones de Trabajo
  const comisiones = [
    { name: 'Seguridad y Convivencia', lead: 'Frente Comunitario de Seguridad' },
    { name: 'Obras y Parques', lead: 'Comité de Embellecimiento Urbano' },
    { name: 'Deportes y Juventud', lead: 'Comité del Skatepark y Torneos' },
    { name: 'Comercio Local', lead: 'Red de Emprendedores de Villas de Granada' },
  ];

  return (
    <section id="quienes-somos" className="py-20 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-3 text-base sm:text-lg font-extrabold uppercase tracking-wider text-amber-300 bg-amber-500/20 px-6 py-2.5 rounded-full border-2 border-amber-500/40 shadow-xl shadow-amber-500/10">
            <ModernIcon icon={Sparkles} size="md" withBackground={false} className="w-5 h-5 text-amber-400"  />
            <span>Junta de Acción Comunal Villas de Granada</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-100 tracking-tight">
            Quiénes Somos
          </h1>
          <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed">
            Conoce la trayectoria, mesa directiva y pilares institucionales que impulsan la convivencia, seguridad y desarrollo de nuestro barrio en Engativá, Bogotá.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-stone-900/80 border border-stone-800 backdrop-blur-xl max-w-3xl mx-auto">
          <button
            onClick={() => setActiveTab('historia')}
            className={`flex-1 min-w-[130px] px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              activeTab === 'historia'
                ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 font-bold'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
            }`}
          >
            <ModernIcon icon={Landmark} size="sm" withBackground={false} className="w-4 h-4"  />
            <span>Historia</span>
          </button>

          <button
            onClick={() => setActiveTab('directiva')}
            className={`flex-1 min-w-[130px] px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              activeTab === 'directiva'
                ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 font-bold'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
            }`}
          >
            <ModernIcon icon={UsersRound} size="sm" withBackground={false} className="w-4 h-4"  />
            <span>Mesa Directiva</span>
          </button>

          <button
            onClick={() => setActiveTab('pilares')}
            className={`flex-1 min-w-[130px] px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              activeTab === 'pilares'
                ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 font-bold'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
            }`}
          >
            <ModernIcon icon={ShieldCheck} size="sm" withBackground={false} className="w-4 h-4"  />
            <span>Pilares</span>
          </button>

          <button
            onClick={() => setActiveTab('escudo')}
            className={`flex-1 min-w-[130px] px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              activeTab === 'escudo'
                ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 font-bold'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
            }`}
          >
            <ModernIcon icon={Award} size="sm" withBackground={false} className="w-4 h-4"  />
            <span>Escudo JAC</span>
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="mt-8 transition-all duration-300">
          
          {/* TAB 1: HISTORIA Y ORIGEN */}
          {activeTab === 'historia' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-4">
                  <div className="flex items-center gap-3 text-amber-400">
                    <ModernIcon icon={Landmark} size="lg" withBackground={false} className="w-6 h-6"  />
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
                      Reseña Histórica de Villas de Granada
                    </h3>
                  </div>
                  <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                    Villas de Granada nació como un proyecto urbanístico residencial clave en el noroccidente de Bogotá, dentro de la histórica localidad de Engativá. Con el paso de las décadas, se transformó en un referente de comunidad organizada, caracterizado por sus amplias zonas verdes, parque vecinal, zona comercial vibrante e infraestructura social activa.
                  </p>
                  <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                    La Junta de Acción Comunal (JAC) fue constituida con Personería Jurídica oficial para velar por los intereses colectivos, gestionar proyectos de alumbrado público, seguridad, pavimentación, parque infantil y el salón comunal para eventos de las familias del barrio.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-stone-900/40 border border-stone-800 space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                      <ModernIcon icon={ShieldCheck} size="sm" withBackground={false} className="w-4 h-4"  />
                    </div>
                    <h4 className="font-serif font-bold text-stone-100 text-sm">Misión Institucional</h4>
                    <p className="text-stone-400 text-xs leading-relaxed font-light">
                      Fomentar la unión vecinal, defender el espacio público y gestionar servicios sociales con transparencia y equidad.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-stone-900/40 border border-stone-800 space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                      <ModernIcon icon={Award} size="sm" withBackground={false} className="w-4 h-4"  />
                    </div>
                    <h4 className="font-serif font-bold text-stone-100 text-sm">Visión Engativá 2030</h4>
                    <p className="text-stone-400 text-xs leading-relaxed font-light">
                      Ser el barrio modelo en Bogotá por su conectividad digital, seguridad ciudadana, sostenibilidad ambiental y comercio inclusivo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="p-6 rounded-3xl bg-stone-900/80 border border-amber-500/30 backdrop-blur-xl space-y-6 text-left shadow-2xl">
                  <div className="flex items-center gap-3">
                    <LogoCoatOfArms size="md" />
                    <div>
                      <h4 className="font-serif font-bold text-stone-100 text-base">Datos Institucionales</h4>
                      <p className="text-xs text-amber-400 font-medium">JAC Villas de Granada</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-stone-300">
                    <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-950/60 border border-stone-800">
                      <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5"  />
                      <div>
                        <p className="font-semibold text-stone-200">Ubicación de la Sede Comunal</p>
                        <p className="text-stone-400 text-[11px]">Calle 77 # 112A-10, Engativá, Bogotá D.C.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-950/60 border border-stone-800">
                      <ModernIcon icon={Clock} size="sm" withBackground={false} className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"  />
                      <div>
                        <p className="font-semibold text-stone-200">Atención Ciudadana</p>
                        <p className="text-stone-400 text-[11px]">Martes y Jueves: 2:00 PM - 6:00 PM | Sábados: 9:00 AM - 1:00 PM</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-950/60 border border-stone-800">
                      <ModernIcon icon={BookOpen} size="sm" withBackground={false} className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5"  />
                      <div>
                        <p className="font-semibold text-stone-200">Personería Jurídica</p>
                        <p className="text-stone-400 text-[11px]">Reconocida por la IDPAC / Alcaldía Mayor de Bogotá</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsDetailModalOpen(true)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
                  >
                    <ModernIcon icon={Info} size="sm" withBackground={false} className="w-4 h-4"  />
                    <span>Ver Estatutos y Estructura Completa</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MESA DIRECTIVA 2026 */}
          {activeTab === 'directiva' && (
            <div className="space-y-8 animate-fadeIn text-left">
              <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-stone-100">Dignatarios y Mesa Directiva 2026</h3>
                    <p className="text-stone-400 text-xs font-light">
                      Líderes electos democráticamente para la representación formal de Villas de Granada.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold self-start sm:self-auto">
                    Periodo Constitucional Vigente
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {membersList.map((member) => (
                    <div
                      key={member.id || member.name}
                      className="p-5 rounded-2xl bg-stone-950/40 border border-stone-800 hover:border-amber-500/40 transition-all flex flex-col sm:flex-row gap-4 items-start"
                    >
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="w-20 h-20 rounded-2xl object-cover border border-stone-700 flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                          <ModernIcon icon={UserCheck} size="xl" withBackground={false} className="w-8 h-8"  />
                        </div>
                      )}

                      <div className="space-y-2 flex-grow text-left">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                            {member.role}
                          </span>
                          <h4 className="font-serif font-bold text-stone-100 text-lg mt-1">{member.name}</h4>
                        </div>

                        <p className="text-stone-300 text-xs leading-relaxed font-light">
                          {member.bio || member.desc}
                        </p>

                        <div className="pt-1 flex flex-wrap gap-3 text-[11px] text-stone-400">
                          {member.phone && (
                            <span className="flex items-center gap-1">
                              <ModernIcon icon={Phone} size="sm" withBackground={false} className="w-3 h-3 text-emerald-400"  />
                              {member.phone}
                            </span>
                          )}
                          {member.email && (
                            <span className="flex items-center gap-1">
                              <ModernIcon icon={Mail} size="sm" withBackground={false} className="w-3 h-3 text-blue-400"  />
                              {member.email}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comisiones */}
              <div className="p-6 rounded-3xl bg-stone-900/40 border border-stone-800 backdrop-blur-md">
                <h4 className="font-serif font-bold text-stone-200 text-base mb-4 flex items-center gap-2">
                  <ModernIcon icon={Layers} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"  />
                  <span>Comisiones de Trabajo Comunitario</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {comisiones.map((com, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-stone-950/60 border border-stone-800/80 space-y-1">
                      <p className="font-semibold text-stone-200 text-xs">{com.name}</p>
                      <p className="text-stone-400 text-[11px] font-light">{com.lead}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PILARES DE GESTIÓN */}
          {activeTab === 'pilares' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeIn text-left">
              
              <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-emerald-500/40 transition-all space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <ModernIcon icon={ShieldCheck} size="md" withBackground={false} className="w-5 h-5"  />
                </div>
                <h4 className="font-serif font-bold text-stone-100 text-lg">Seguridad Preventiva</h4>
                <p className="text-stone-400 text-xs leading-relaxed font-light">
                  Coordinación constante con el CAI de Policía, cámaras comunitarias de videovigilancia y red de alertas en WhatsApp.
                </p>
                <div className="pt-2 text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                  <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                  <span>Red Activa 24/7</span>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-amber-500/40 transition-all space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <ModernIcon icon={Briefcase} size="md" withBackground={false} className="w-5 h-5"  />
                </div>
                <h4 className="font-serif font-bold text-stone-100 text-lg">Comercio Local</h4>
                <p className="text-stone-400 text-xs leading-relaxed font-light">
                  Impulso al directorio de emprendedores, visibilidad digital gratuita para tiendas de barrio, restaurantes y servicios.
                </p>
                <div className="pt-2 text-[11px] text-amber-400 font-medium flex items-center gap-1">
                  <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                  <span>Directorio Comunitario</span>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-blue-500/40 transition-all space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                  <ModernIcon icon={Trees} size="md" withBackground={false} className="w-5 h-5"  />
                </div>
                <h4 className="font-serif font-bold text-stone-100 text-lg">Parques & Ecología</h4>
                <p className="text-stone-400 text-xs leading-relaxed font-light">
                  Mantenimiento del Parque Comunal, arbolado urbano, recolección limpia de escombros y espacios pet-friendly.
                </p>
                <div className="pt-2 text-[11px] text-blue-400 font-medium flex items-center gap-1">
                  <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                  <span>Espacio Público Sostenible</span>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-purple-500/40 transition-all space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                  <ModernIcon icon={ScrollText} size="md" withBackground={false} className="w-5 h-5"  />
                </div>
                <h4 className="font-serif font-bold text-stone-100 text-lg">Transparencia Total</h4>
                <p className="text-stone-400 text-xs leading-relaxed font-light">
                  Publicación libre de actas, informes presupuestales, estados financieros e historial auditado de la JAC.
                </p>
                <div className="pt-2 text-[11px] text-purple-400 font-medium flex items-center gap-1">
                  <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                  <span>Portal Abierto</span>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: ESCUDO Y SIMBOLISMO */}
          {activeTab === 'escudo' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn text-left">
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-stone-900/90 p-6 backdrop-blur-xl shadow-2xl text-center space-y-6">
                  <div className="relative py-4 flex flex-col items-center">
                    <LogoCoatOfArms size="2xl" variant="hero-crest" />
                    <h3 className="font-serif text-2xl font-bold text-amber-300 mt-4 tracking-wide">
                      Escudo Oficial de la JAC
                    </h3>
                    <p className="text-xs text-stone-300 font-light max-w-md mx-auto mt-1">
                      Emblema institucional aprobado en asamblea general. Representa la fe, la cultura deportiva y el arraigo vecinal en Engativá.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-serif font-bold text-xs tracking-wider uppercase">
                    J.A.C. VILLAS DE GRANADA • BOGOTÁ • COMUNIDAD, UNIDAD Y FE
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="p-4 rounded-2xl bg-stone-900/60 border border-stone-800 space-y-1">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                    <ModernIcon icon={Church} size="sm" withBackground={false} className="w-4 h-4"  />
                    <span>Cuartel Superior: Parroquia y Tradición Fe</span>
                  </div>
                  <p className="text-xs text-stone-300 font-light leading-relaxed">
                    Representa la fe cristiana y los valores éticos transmitidos entre las familias tradicionales que fundaron el barrio.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/60 border border-stone-800 space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <ModernIcon icon={Smile} size="sm" withBackground={false} className="w-4 h-4"  />
                    <span>Cuartel Inferior Izquierdo: Skatepark y Juventud</span>
                  </div>
                  <p className="text-xs text-stone-300 font-light leading-relaxed">
                    Símbolo de la energía juvenil, la cultura urbana, el deporte al aire libre y la recreación sana en los parques.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900/60 border border-stone-800 space-y-1">
                  <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                    <ModernIcon icon={Landmark} size="sm" withBackground={false} className="w-4 h-4"  />
                    <span>Cuartel Inferior Derecho: Salón Comunal y Casa JAC</span>
                  </div>
                  <p className="text-xs text-stone-300 font-light leading-relaxed">
                    El hogar de las asambleas, reuniones de vecinos, capacitaciones, talleres y actividades sociales de la JAC.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* DETAIL MODAL: ESTATUTOS Y ESTRUCTURA ORGANIZACIONAL */}
      {isDetailModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-xl animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
            
            <button
              onClick={() => setIsDetailModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
            >
              <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"  />
            </button>

            <div className="flex items-center gap-3">
              <LogoCoatOfArms size="md" />
              <div>
                <h3 className="font-serif font-bold text-stone-100 text-xl">
                  Estatutos y Organización JAC
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  Junta de Acción Comunal Villas de Granada • Bogotá
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-stone-300 leading-relaxed font-light">
              <div className="p-4 rounded-2xl bg-stone-950/40 border border-stone-800 space-y-2">
                <h4 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                  <ModernIcon icon={BookOpen} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"  />
                  <span>Marco Legal y Personería</span>
                </h4>
                <p className="text-stone-400">
                  La Junta de Acción Comunal de Villas de Granada es una organización civil sin ánimo de lucro, de carácter comunitario, regida por la Ley 2166 de 2021 de la República de Colombia y supervisada por el Instituto Distrital de la Participación y Acción Comunal (IDPAC).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-stone-950/40 border border-stone-800 space-y-2">
                <h4 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                  <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                  <span>Asambleas Generales Ordinarias</span>
                </h4>
                <p className="text-stone-400">
                  Se convocan tres (3) veces al año (Marzo, Julio y Noviembre) en el Salón Comunal. Todos los afiliados inscritos en el libro oficial tienen derecho a voz y voto para la aprobación de presupuestos e informes de gestión.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-stone-950/40 border border-stone-800 space-y-2">
                <h4 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                  <ModernIcon icon={Phone} size="sm" withBackground={false} className="w-4 h-4 text-blue-400"  />
                  <span>Atención al Afiliado y Solicitudes</span>
                </h4>
                <p className="text-stone-400">
                  Las solicitudes de certificados de residencia, inscripciones al libro de afiliados o solicitudes de uso del salón comunal se pueden radicar directamente en este portal en la sección PQRS o presencialmente en la sede comunal.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-800 flex justify-end">
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all"
              >
                Entendido
              </button>
            </div>

          </div>
        </div>,
        document.body
      )}

    </section>
  );
};

