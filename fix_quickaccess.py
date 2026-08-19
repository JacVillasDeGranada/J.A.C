import re

with open('src/components/QuickAccessServices.tsx', 'r') as f:
    content = f.read()

content = content.replace("import {", "import {\n  ModernIcon\n} from './ModernIcon';\nimport {")
content = content.replace("icon: CalendarCheck", "icon: CalendarCheck") # Eventos
content = content.replace("icon: Store", "icon: Store") # Comercio
content = content.replace("icon: ClipboardList", "icon: ClipboardList")
content = content.replace("icon: MapPinned", "icon: MapPinned")

# We want to replace the whole 
# <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-900/40 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_10px_rgba(245,158,11,0.1)] group-hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:scale-110 transition-all duration-300 group-hover:border-amber-400/50">
#   <Icon className="w-6 h-6 drop-shadow-md group-hover:drop-shadow-[0_0_8px_rgba(252,211,77,0.8)] transition-all duration-300" />
# </div>
# with <ModernIcon icon={Icon} size="lg" variant={item.color as any} />

wrapper_old = """<div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-900/40 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_10px_rgba(245,158,11,0.1)] group-hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:scale-110 transition-all duration-300 group-hover:border-amber-400/50">
                      <Icon className="w-6 h-6 drop-shadow-md group-hover:drop-shadow-[0_0_8px_rgba(252,211,77,0.8)] transition-all duration-300" />
                    </div>"""

wrapper_new = """<ModernIcon icon={Icon} size="lg" variant={item.color as any} />"""

content = content.replace(wrapper_old, wrapper_new)

with open('src/components/QuickAccessServices.tsx', 'w') as f:
    f.write(content)

