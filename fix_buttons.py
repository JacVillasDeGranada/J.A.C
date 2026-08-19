import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Remove mobile promote button logic
old_mobile_role = """              {/* Role Badge in Header on Mobile/Tablet */}
              <div className="lg:hidden flex items-center gap-1.5">
                {isSuperuser ? (
                  <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-lg text-[10px] border border-amber-500/30 flex items-center gap-1 font-bold">
                    <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3 h-3"  /> Super
                  </span>
                ) : (
                  <button
                    onClick={handlePromoteToSuperuser}
                    className="text-amber-300 bg-amber-500/20 hover:bg-amber-500 hover:text-stone-950 px-2 py-0.5 rounded-lg text-[10px] font-bold border border-amber-500/40 flex items-center gap-1 transition-all"
                  >
                    <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3 h-3"  /> Activar Super
                  </button>
                )}
              </div>"""

new_mobile_role = """              {/* Role Badge in Header on Mobile/Tablet */}
              <div className="lg:hidden flex items-center gap-1.5">
                <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-lg text-[10px] border border-amber-500/30 flex items-center gap-1 font-bold">
                  <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3 h-3"  /> Super
                </span>
              </div>"""

if old_mobile_role in content:
    content = content.replace(old_mobile_role, new_mobile_role)


old_desktop_role = """            {/* Role Badge & Elevation on Desktop */}
            <div className="hidden lg:block p-3 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-stone-300">Rol Activo:</span>
                {isSuperuser ? (
                  <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
                    <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3 h-3"  /> Superusuario
                  </span>
                ) : (
                  <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                    Directivo JAC
                  </span>
                )}
              </div>
              {!isSuperuser && (
                <button
                  onClick={handlePromoteToSuperuser}
                  className="w-full py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-stone-950 text-[11px] font-bold transition-all flex items-center justify-center gap-1"
                >
                  <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3 h-3"  />
                  <span>Activar Superusuario</span>
                </button>
              )}
            </div>"""

new_desktop_role = """            {/* Role Badge & Elevation on Desktop */}
            <div className="hidden lg:block p-3 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-stone-300">Rol Activo:</span>
                <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
                  <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3 h-3"  /> Superusuario
                </span>
              </div>
            </div>"""

if old_desktop_role in content:
    content = content.replace(old_desktop_role, new_desktop_role)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)

