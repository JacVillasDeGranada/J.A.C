import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Replace handleAuthenticate
old_handle_auth = """  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = passcode.trim().toUpperCase();
    if (clean === '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]' || clean === 'ADMIN' || clean === 'MASTER' || clean === 'ROOT') {
      setIsAuthenticated(true);
      setIsSuperuser(true);
      setPasscodeError(false);
    } else if (clean === '2026' || clean === 'JAC') {
      setIsAuthenticated(true);
      setIsSuperuser(false);
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };"""

new_handle_auth = """  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = passcode.trim();
    if (clean === '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]') {
      setIsAuthenticated(true);
      setIsSuperuser(true);
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };"""

if old_handle_auth in content:
    content = content.replace(old_handle_auth, new_handle_auth)

# Replace passcode input placeholder and error message, add forgot password
old_login_ui = """              <input
                type="password"
                required
                autoFocus
                placeholder="Ingresa clave ([CREDENCIAL_HISTORICA_ELIMINADA_P0.1] / ADMIN / 2026)"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setPasscodeError(false);
                }}
                className={`w-full px-4 py-3 rounded-xl bg-stone-950 border text-stone-100 text-xs focus:outline-none transition-colors ${
                  passcodeError
                    ? 'border-rose-500/80 focus:border-rose-400'
                    : 'border-stone-800 focus:border-amber-500'
                }`}
              />
              {passcodeError && (
                <p className="text-rose-400 text-[10px] mt-1.5 flex items-center gap-1">
                  <XCircle className="w-3 h-3" />
                  Clave incorrecta.
                </p>
              )}
            </div>
            
            <button
              type="submit"
              className="w-full px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-500/10"
            >
              <Lock className="w-4 h-4" />
              <span>Desbloquear Terminal</span>
            </button>
          </form>"""

new_login_ui = """              <input
                type="password"
                required
                autoFocus
                placeholder="Ingresa la contraseña de Superusuario"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setPasscodeError(false);
                }}
                className={`w-full px-4 py-3 rounded-xl bg-stone-950 border text-stone-100 text-xs focus:outline-none transition-colors ${
                  passcodeError
                    ? 'border-rose-500/80 focus:border-rose-400'
                    : 'border-stone-800 focus:border-amber-500'
                }`}
              />
              {passcodeError && (
                <p className="text-rose-400 text-[10px] mt-1.5 flex items-center gap-1">
                  <XCircle className="w-3 h-3" />
                  Contraseña incorrecta.
                </p>
              )}
            </div>
            
            <button
              type="submit"
              className="w-full px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-500/10 mb-4"
            >
              <Lock className="w-4 h-4" />
              <span>Desbloquear Terminal</span>
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => alert('Para recuperar o modificar la contraseña de Superusuario, por favor envíe un correo a: villasdegranada2026@gmail.com o comuníquese al celular: 3105671212')}
                className="text-stone-400 hover:text-amber-400 text-[11px] underline underline-offset-2 transition-colors"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          </form>"""

if old_login_ui in content:
    content = content.replace(old_login_ui, new_login_ui)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
