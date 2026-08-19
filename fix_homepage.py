import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# Add Course to imports
content = content.replace(
    "import { CommunityNews, Comercio, TransparencyDocument, GalleryItem, SiteConfig } from '../types';",
    "import { Course, CommunityNews, Comercio, TransparencyDocument, GalleryItem, SiteConfig } from '../types';"
)

# Add to props
content = content.replace(
    "  newsList: CommunityNews[];",
    "  coursesList: Course[];\n  newsList: CommunityNews[];"
)

# Add to component signature
content = content.replace(
    "  newsList,",
    "  coursesList,\n  newsList,"
)

# Now, add CoursesSection right after Services Section (4. SERVICIOS INSTITUCIONALES PREVIEW)
# Let's search for "4. SERVICIOS"
services_idx = content.find("{/* 5. PORTAL PREVIEW (Noticias y Comercios) */}")
if services_idx != -1:
    courses_section = """
      {/* 4.5. CURSOS DEL SALÓN COMUNAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Salón Comunal
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-2">
              Cursos y Actividades
            </h2>
            <p className="text-stone-400 text-sm font-light mt-2 max-w-2xl">
              Conoce los cursos disponibles actualmente en nuestro salón comunal. ¡Inscríbete y participa!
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
              <div key={course.id} className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 flex flex-col text-left hover:border-amber-500/50 transition-colors backdrop-blur-xl">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    <ModernIcon icon={Award} size="lg" withBackground={false} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-stone-950 bg-amber-500 px-3 py-1 rounded-full">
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
                    <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400" />
                    <span>Inscripciones: <a href={`https://wa.me/${course.contactNumber.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors">{course.contactNumber}</a></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
"""
    content = content[:services_idx] + courses_section + "\n" + content[services_idx:]

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(content)
