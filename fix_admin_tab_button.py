import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

sidebar_tab = """
              <button
                onClick={() => setActiveTab('cursos')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === 'cursos'
                    ? 'bg-blue-500 text-stone-950 shadow-md shadow-blue-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <ModernIcon icon={Award} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"  />
                <span>Cursos</span>
              </button>
"""

grid_tab = """
                  <button
                    onClick={() => setActiveTab('cursos')}
                    className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={Award} size="sm" withBackground={false} className="w-4 h-4 text-blue-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Cursos & Talleres</p>
                    <p className="text-[10px] text-stone-400">Gestionar cursos del salón</p>
                  </button>
"""

content = content.replace(
    "              <button\n                onClick={() => setActiveTab('galeria')",
    sidebar_tab + "              <button\n                onClick={() => setActiveTab('galeria')"
)

content = content.replace(
    "                  <button\n                    onClick={() => setActiveTab('galeria')",
    grid_tab + "                  <button\n                    onClick={() => setActiveTab('galeria')"
)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
