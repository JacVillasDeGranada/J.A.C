import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

courses_section = """
      {/* 5.5. CURSOS DEL SALÓN COMUNAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              Cursos y Actividades
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-2">
              Salón Comunal
            </h2>
            <p className="text-stone-400 text-sm font-light mt-2 max-w-2xl">
              Conoce los cursos y talleres disponibles actualmente en nuestra sede. ¡Inscríbete!
            </p>
          </div>
        </div>

        {coursesList.filter(c => c.isActive).length === 0 ? (
          <div className="rounded-3xl border border-stone-800/80 p-12 text-center bg-stone-900/40">
            <ModernIcon icon={Award} size="lg" variant="stone" className="mx-auto opacity-50" />
            <h3 className="font-serif text-lg font-bold text-stone-300 mt-4">Sin cursos activos</h3>
            <p className="text-stone-500 text-xs mt-1">En este momento no hay cursos programados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesList.filter(c => c.isActive).map((course) => (
              <div key={course.id} className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 flex flex-col text-left hover:border-blue-500/50 transition-colors backdrop-blur-xl">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                    <ModernIcon icon={Award} size="lg" withBackground={false} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-stone-100 bg-stone-800 border border-stone-700 px-3 py-1 rounded-full">
                    {course.rate}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-100 mb-2">{course.name}</h3>
                <p className="text-stone-400 text-xs font-light mb-4 flex-grow">{course.description}</p>
                <div className="space-y-3 pt-4 border-t border-stone-800/60">
                  <div className="flex items-center gap-3 text-stone-300 text-xs">
                    <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400" />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex items-center gap-3 text-stone-300 text-xs">
                    <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-amber-400" />
                    <span>Inscripciones: <a href={`https://wa.me/57${course.contactNumber.replace(/\D/g,'').removeprefix('57')}`} target="_blank" rel="noreferrer" className="text-stone-100 hover:text-amber-400 transition-colors">{course.contactNumber}</a></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
"""

if "{/* 5.5. CURSOS DEL SALÓN COMUNAL */}" not in content:
    idx = content.find("{/* 6. TRANSPARENCIA PREVIEW */}")
    if idx != -1:
        content = content[:idx] + courses_section + "\n      " + content[idx:]
        with open('src/pages/HomePage.tsx', 'w') as f:
            f.write(content)
        print("Injected courses section")
