import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# I will find the left over metrics block starting from line 160
# Just replace it properly
bad_leftover_pattern = re.compile(r"(\s*<div className=\"p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 backdrop-blur-md text-left\">\s*<p className=\"text-2xl sm:text-3xl font-extrabold text-stone-100 font-serif\">35\+</p>.*?Consulta PQRS y Documentos</span>\s*</p>\s*</div>\s*</div>\s*</div>)", re.DOTALL)

# Let's replace the whole section 1 to be clean
s1_start = content.find("{/* 1. HERO SECTION */}")
s3_start = content.find("{/* 3. NOTICIAS DESTACADAS */}")

good_s1 = """      {/* 1. HERO SECTION */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
        {/* Background Mesh */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-amber-600/15 via-emerald-600/10 to-transparent blur-[140px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-100 tracking-tight leading-[1.15]">
                {heroTitle}
              </h1>

              {/* Action Buttons Group */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/servicios/reserva"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-semibold text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4"  />
                  <span>Reservar Salón Comunal</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"  />
                </Link>
                <Link
                  to="/comercios"
                  className="px-6 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-stone-100 border border-stone-800 hover:border-amber-500/40 font-semibold text-sm flex items-center gap-2 transition-all backdrop-blur-md"
                >
                  <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"  />
                  <span>Directorio Comercial</span>
                </Link>
                <Link
                  to="/ubicacion"
                  className="px-5 py-3.5 rounded-2xl bg-stone-900/50 hover:bg-stone-800/80 text-stone-300 border border-stone-800 font-medium text-sm flex items-center gap-2 transition-all backdrop-blur-md"
                >
                  <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                  <span>Cómo Llegar</span>
                </Link>
              </div>

              {/* AI Concierge Teaser */}
              <div className="pt-2">
                <div 
                  onClick={onOpenAIConcierge}
                  className="p-4 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-500/50 transition-all cursor-pointer flex items-center justify-between gap-4 backdrop-blur-xl group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-4 h-4"  />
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

            {/* Right Column Glass Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-stone-900/80 backdrop-blur-xl p-3 shadow-2xl group">
                <div className="relative h-[380px] sm:h-[440px] rounded-2xl overflow-hidden flex flex-col items-center justify-center bg-gradient-to-b from-stone-950/90 via-stone-900/90 to-stone-950 p-6 text-center">
                  
                  {/* Background Photo Overlay */}
                  <img
                    src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80"
                    alt="Salón Comunal y Parque Villas de Granada"
                    className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />

                  {/* 3D Floating Coat of Arms */}
                  <div className="relative z-10 my-auto flex flex-col items-center transform group-hover:scale-105 transition-transform duration-700">
                    <LogoCoatOfArms size="2xl" variant="hero-crest" />
                    
                    <div className="mt-4 space-y-1 max-w-xs">
                      <p className="font-serif text-lg font-bold text-amber-300 tracking-wide drop-shadow-md">
                        J.A.C. VILLAS DE GRANADA
                      </p>
                      <p className="text-[11px] text-stone-300 font-light tracking-widest uppercase">
                        Comunidad • Unidad • Fe
                      </p>
                    </div>
                  </div>

                  {/* Top Badge Overlay */}
                  <div className="absolute top-4 left-4 p-2.5 rounded-2xl bg-stone-950/80 backdrop-blur-md border border-stone-800 text-left space-y-0.5 z-20">
                    <p className="text-[10px] text-amber-400 uppercase tracking-wider font-semibold">Engativá, Bogotá</p>
                    <p className="text-[11px] font-bold text-stone-100 flex items-center gap-1">
                      <ModernIcon icon={Landmark} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
                      <span>Cl. 78 #111-51</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

"""

new_content = content[:s1_start] + good_s1 + content[s3_start:]
with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(new_content)
