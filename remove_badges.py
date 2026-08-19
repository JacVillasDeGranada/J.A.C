import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

mobile_badge = """              {/* Role Badge in Header on Mobile/Tablet */}
              <div className="lg:hidden flex items-center gap-1.5">
                <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-lg text-[10px] border border-amber-500/30 flex items-center gap-1 font-bold">
                  <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3 h-3"  /> Super
                </span>
              </div>"""

desktop_badge = """            {/* Role Badge & Elevation on Desktop */}
            <div className="hidden lg:block p-3 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-stone-300">Rol Activo:</span>
                <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
                  <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3 h-3"  /> Superusuario
                </span>
              </div>
            </div>"""

if mobile_badge in content:
    content = content.replace(mobile_badge, "")
if desktop_badge in content:
    content = content.replace(desktop_badge, "")

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)

