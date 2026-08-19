import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Add image input to course form
input_to_add = """
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">URL de la Imagen (Opcional)</label>
                    <input
                      name="imageUrl"
                      defaultValue={editingCourse?.imageUrl}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      placeholder="Ej. https://images.unsplash.com/photo-..."
                    />
                  </div>
"""

content = content.replace(
    'placeholder="Descripción detallada del curso..."\n                    />\n                  </div>',
    'placeholder="Descripción detallada del curso..."\n                    />\n                  </div>' + input_to_add
)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
