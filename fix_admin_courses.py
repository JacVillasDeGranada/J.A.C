import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Add editingCourse state
state_to_add = """  const [editingCourse, setEditingCourse] = useState<Course | null>(null);"""
content = content.replace(
    "  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);",
    "  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);\n" + state_to_add
)

# Add course handlers
handlers_to_add = """
  const handleCourseSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      schedule: formData.get('schedule') as string,
      rate: formData.get('rate') as string,
      contactNumber: formData.get('contactNumber') as string,
      isActive: formData.get('isActive') === 'on'
    };

    if (editingCourse && onEditCourse) {
      onEditCourse({ ...editingCourse, ...data });
      setEditingCourse(null);
    } else if (onCreateCourse) {
      onCreateCourse(data);
    }
    e.currentTarget.reset();
  };
"""

content = content.replace(
    "  const handleGallerySubmit = (e: React.FormEvent<HTMLFormElement>) => {",
    handlers_to_add + "  const handleGallerySubmit = (e: React.FormEvent<HTMLFormElement>) => {"
)


panel_to_add = """
          {activeTab === 'cursos' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Gestión de Cursos</h2>
                <p className="text-stone-400 text-xs mt-0.5">Administra los cursos y actividades del salón comunal.</p>
              </div>

              {/* Create/Edit Course Form */}
              <form onSubmit={handleCourseSubmit} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                    <ModernIcon icon={editingCourse ? Edit3 : Plus} size="sm" withBackground={false} className="w-4 h-4 text-blue-400" />
                    <span>{editingCourse ? 'Editar Curso' : 'Agregar Nuevo Curso'}</span>
                  </h3>
                  {editingCourse && (
                    <button
                      type="button"
                      onClick={() => setEditingCourse(null)}
                      className="text-xs text-stone-400 hover:text-stone-300"
                    >
                      Cancelar edición
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Nombre del Curso</label>
                    <input
                      name="name"
                      required
                      defaultValue={editingCourse?.name}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      placeholder="Ej. Taekwondo"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Horario</label>
                    <input
                      name="schedule"
                      required
                      defaultValue={editingCourse?.schedule}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      placeholder="Ej. Lunes y Miércoles, 6 PM - 8 PM"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Tarifa / Costo</label>
                    <input
                      name="rate"
                      required
                      defaultValue={editingCourse?.rate}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      placeholder="Ej. $40.000 / mes"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Teléfono o WhatsApp</label>
                    <input
                      name="contactNumber"
                      required
                      defaultValue={editingCourse?.contactNumber}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      placeholder="Ej. +57 312 345 6789"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Descripción</label>
                    <textarea
                      name="description"
                      required
                      defaultValue={editingCourse?.description}
                      rows={2}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors resize-none"
                      placeholder="Descripción detallada del curso..."
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="isActive"
                      id="isActiveCourse"
                      defaultChecked={editingCourse ? editingCourse.isActive : True}
                      className="w-4 h-4 rounded border-stone-800 text-blue-500 focus:ring-blue-500 bg-stone-900"
                    />
                    <label htmlFor="isActiveCourse" className="text-xs text-stone-300">
                      Curso activo (Visible en la página de inicio)
                    </label>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-stone-950 font-bold text-xs rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex items-center gap-2"
                  >
                    <ModernIcon icon={Save} size="sm" withBackground={false} className="w-4 h-4" />
                    <span>{editingCourse ? 'Guardar Cambios' : 'Publicar Curso'}</span>
                  </button>
                </div>
              </form>

              {/* Courses List */}
              <div className="space-y-4">
                {coursesList.map((course) => (
                  <div key={course.id} className="p-4 rounded-2xl bg-stone-900/60 border border-stone-800/80 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`w-2 h-2 rounded-full ${course.isActive ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        <h4 className="font-bold text-stone-100 text-sm">{course.name}</h4>
                        <span className="text-[10px] font-bold text-stone-500 bg-stone-900 px-2 py-0.5 rounded-full border border-stone-800">
                          {course.rate}
                        </span>
                      </div>
                      <p className="text-stone-400 text-xs mb-1">{course.schedule} • {course.contactNumber}</p>
                      <p className="text-stone-500 text-xs line-clamp-1">{course.description}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          if (onEditCourse) {
                            onEditCourse({ ...course, isActive: !course.isActive });
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${course.isActive ? 'text-amber-400 border-amber-500/30 hover:bg-amber-500/10' : 'text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10'}`}
                      >
                        {course.isActive ? 'Desactivar' : 'Activar'}
                      </button>
                      <button
                        onClick={() => setEditingCourse(course)}
                        className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
                        title="Editar"
                      >
                        <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-4 h-4" />
                      </button>
                      {onDeleteCourse && (
                        <button
                          onClick={() => {
                            if (window.confirm('¿Está seguro de eliminar este curso?')) {
                              onDeleteCourse(course.id);
                            }
                          }}
                          className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400 transition-colors"
                          title="Eliminar"
                        >
                          <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {coursesList.length === 0 && (
                  <div className="text-center py-8 bg-stone-900/40 rounded-2xl border border-stone-800 border-dashed">
                    <p className="text-stone-500 text-xs">No hay cursos registrados.</p>
                  </div>
                )}
              </div>
            </div>
          )}
"""
panel_to_add = panel_to_add.replace("True", "true")

content = content.replace(
    "          {activeTab === 'galeria' && (",
    panel_to_add + "          {activeTab === 'galeria' && ("
)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
