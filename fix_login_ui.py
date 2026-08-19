import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Replace the text chunk
old_text_chunk = """          <div className="space-y-2">
            <p className="text-stone-300 text-xs leading-relaxed font-light">
              Ingresa la clave oficial para gestionar las reservas, solicitudes o editar los contenidos del sitio.
            </p>
            <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 text-[11px] space-y-1">
              <p className="text-amber-300 font-bold flex items-center gap-1">
                <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3.5 h-3.5"  /> Claves de acceso disponibles:
              </p>
              <ul className="text-stone-400 space-y-0.5 list-disc list-inside">
                <li><strong className="text-amber-400">SUPER</strong> o <strong className="text-amber-400">ADMIN</strong> : Rol Superusuario (Control Total)</li>
                <li><strong className="text-stone-200">2026</strong> o <strong className="text-stone-200">JAC</strong> : Rol Directivo Estándar</li>
              </ul>
            </div>
          </div>"""

new_text_chunk = """          <div className="space-y-2">
            <p className="text-stone-300 text-sm leading-relaxed font-medium">
              INGRESA TU CONTRASEÑA
            </p>
          </div>"""

if old_text_chunk in content:
    content = content.replace(old_text_chunk, new_text_chunk)
else:
    print("Warning: old_text_chunk not found")

# Replace input placeholder
old_input = 'placeholder="Ingresa clave (SUPER / ADMIN / 2026)"'
new_input = 'placeholder="Ingresa tu contraseña"'
content = content.replace(old_input, new_input)

# Replace passcode error message
old_error = """              {passcodeError && (
                <p className="text-rose-400 text-[11px] mt-2 font-semibold flex items-center gap-1 animate-fadeIn">
                  <span>⚠️ Clave incorrecta. Claves válidas: SUPER, ADMIN, 2026 o JAC</span>
                </p>
              )}"""

new_error = """              {passcodeError && (
                <p className="text-rose-400 text-[11px] mt-2 font-semibold flex items-center gap-1 animate-fadeIn">
                  <span>⚠️ Contraseña incorrecta.</span>
                </p>
              )}"""

content = content.replace(old_error, new_error)

# Add forgot password div below the buttons
old_buttons = """            <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
              >
                Ingresar al Panel
              </button>
            </div>
          </form>"""

new_buttons = """            <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
              >
                Ingresar al Panel
              </button>
            </div>
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => alert('Para recuperar o modificar la contraseña, por favor comuníquese al correo: villasdegranada2026@gmail.com o al celular: 3105671212')}
                className="text-stone-400 hover:text-amber-400 text-[11px] underline underline-offset-2 transition-colors"
              >
                ¿Olvidó su contraseña?
              </button>
            </div>
          </form>"""

if old_buttons in content:
    content = content.replace(old_buttons, new_buttons)
else:
    print("Warning: old_buttons not found")


with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
