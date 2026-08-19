import re

with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

# Remove useAuth from the top
content = content.replace("import { useAuth } from '../contexts/AuthContext';\n", "")
content = content.replace("  const { user, signOut } = useAuth();\n", "")

# Replace desktop action buttons
desktop_buttons = """        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <Link
            to="/servicios/reserva"
            className="px-4 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-xs shadow-md shadow-amber-500/10 flex items-center gap-1.5 transition-all"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Reservar Salón</span>
          </Link>
          
          <button
            onClick={onOpenAIConcierge}
            className="px-4 py-1.5 rounded-full bg-stone-800/80 hover:bg-stone-700/80 text-stone-100 border border-amber-500/30 hover:border-amber-500/50 text-xs font-medium flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Concierge</span>
          </button>
        </div>"""

start_desktop = content.find('{/* Action Buttons */}')
end_desktop = content.find('</div>', content.find('<span>AI Concierge</span>', start_desktop)) + 6

content = content[:start_desktop] + desktop_buttons + content[end_desktop:]

# Replace mobile action buttons
mobile_buttons = """          <div className="pt-2 border-t border-stone-800/80 grid grid-cols-2 gap-2">
            <Link
              to="/ubicacion"
              className="py-2.5 rounded-xl text-xs font-medium bg-stone-900 text-stone-200 border border-stone-800 flex items-center justify-center gap-1.5"
            >
              <MapPinned className="w-3.5 h-3.5 text-amber-400" />
              <span>Mapa</span>
            </Link>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAIConcierge();
              }}
              className="py-2.5 rounded-xl text-xs font-medium bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Bot</span>
            </button>
          </div>"""

start_mobile = content.find('<div className="pt-2 border-t border-stone-800/80 grid grid-cols-2 gap-2">')
end_mobile = content.find('</div>', content.find('<span>AI Bot</span>', start_mobile)) + 6

content = content[:start_mobile] + mobile_buttons + content[end_mobile:]

with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)
