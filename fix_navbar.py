import re

with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

import_statement = "import { useAuth } from '../contexts/AuthContext';\nimport { UserCircle, LogOut } from 'lucide-react';\n"
content = import_statement + content

# add useAuth inside Navbar
useauth_decl = "  const { user, signOut } = useAuth();\n"
content = content.replace('export const Navbar = ({ onOpenAIConcierge }: NavbarProps) => {', 'export const Navbar = ({ onOpenAIConcierge }: NavbarProps) => {\n' + useauth_decl)

# Update action buttons desktop
action_buttons_start = content.find('{/* Action Buttons */}')
action_buttons_end = content.find('</div>', action_buttons_start) + 6

desktop_buttons = """        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-400 font-medium hidden 2xl:block truncate max-w-[150px]">
                {user.email}
              </span>
              <button
                onClick={() => signOut()}
                className="px-3 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 hover:border-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-all"
                title="Cerrar sesión"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">Salir</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 hover:border-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <UserCircle className="w-4 h-4 text-amber-400" />
              <span>Ingresar</span>
            </Link>
          )}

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

content = content[:action_buttons_start] + desktop_buttons + content[action_buttons_end:]


# Mobile buttons
mobile_buttons_start = content.find('<div className="pt-2 border-t border-stone-800/80 grid grid-cols-2 gap-2">')

mobile_auth = """          <div className="pt-2 border-t border-stone-800/80 grid grid-cols-2 gap-2">
            {user ? (
               <button
                  onClick={() => signOut()}
                  className="py-2.5 rounded-xl text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Cerrar Sesión</span>
                </button>
            ) : (
               <Link
                  to="/login"
                  className="py-2.5 rounded-xl text-xs font-medium bg-stone-900 text-amber-400 border border-stone-800 flex items-center justify-center gap-1.5"
                >
                  <UserCircle className="w-4 h-4" />
                  <span>Ingresar</span>
                </Link>
            )}
"""

content = content.replace('<div className="pt-2 border-t border-stone-800/80 grid grid-cols-2 gap-2">', mobile_auth)


with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)
