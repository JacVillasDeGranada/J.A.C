import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

start_marker = "  // --- 1. LOGIN GATE SCREEN ---"
end_marker = "  const pendingComercios ="

start_idx = content.find(start_marker)
end_idx = content.find(end_marker)

new_login_screen = """  // --- 1. LOGIN GATE SCREEN ---
  if (!isAuthenticated) {
    return createPortal(
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-xl animate-fadeIn">
        <div className="relative w-full max-w-md rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
          
          <button
            onClick={() => {
              if (isRecoveryModalOpen) {
                setIsRecoveryModalOpen(false);
                setRecoveryStep('options');
              } else {
                onClose();
              }
            }}
            className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
          >
            <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5" />
          </button>

          {!isRecoveryModalOpen ? (
            <>
              {/* NORMAL LOGIN */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <ModernIcon icon={Lock} size="lg" withBackground={false} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-stone-100 text-lg">Acceso Panel JAC 2026</h3>
                  <p className="text-xs text-amber-400 font-medium">Villas de Granada • Control de Cambios</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-stone-300 text-sm leading-relaxed font-medium">
                  INGRESA TU CONTRASEÑA
                </p>
              </div>

              <form onSubmit={handleAuthenticate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                    Clave de Acceso *
                  </label>
                  <input
                    type="password"
                    required
                    autoFocus
                    placeholder="Ingresa tu contraseña"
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
                    <p className="text-rose-400 text-[11px] mt-2 font-semibold flex items-center gap-1 animate-fadeIn">
                      <span>⚠️ Contraseña incorrecta.</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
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
                    onClick={() => {
                      setIsRecoveryModalOpen(true);
                      setRecoveryStep('options');
                    }}
                    className="text-stone-400 hover:text-amber-400 text-[11px] underline underline-offset-2 transition-colors"
                  >
                    ¿Olvidó su contraseña?
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              {/* RECOVERY MODALS */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <ModernIcon icon={ShieldCheck} size="lg" withBackground={false} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-stone-100 text-lg">
                    {recoveryStep === 'options' && "Opciones de Seguridad"}
                    {recoveryStep === 'recover' && "Recuperar Contraseña"}
                    {recoveryStep === 'change' && "Modificar Contraseña"}
                    {recoveryStep === 'success' && "¡Operación Exitosa!"}
                  </h3>
                  <p className="text-xs text-amber-400 font-medium">Asistencia para Administradores</p>
                </div>
              </div>

              {recoveryStep === 'options' && (
                <div className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    ¿Qué acción deseas realizar con tu contraseña de Superusuario?
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={() => setRecoveryStep('recover')}
                      className="w-full p-4 rounded-xl border border-stone-700 hover:border-amber-500/50 bg-stone-950 text-left transition-colors flex items-center gap-3 group"
                    >
                      <div className="p-2 rounded-lg bg-stone-900 text-stone-300 group-hover:text-amber-400">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-stone-200 group-hover:text-amber-400">Enviarme la contraseña</p>
                        <p className="text-[10px] text-stone-500">Recibir copia al correo o WhatsApp registrado.</p>
                      </div>
                    </button>

                    <button
                      onClick={() => setRecoveryStep('change')}
                      className="w-full p-4 rounded-xl border border-stone-700 hover:border-amber-500/50 bg-stone-950 text-left transition-colors flex items-center gap-3 group"
                    >
                      <div className="p-2 rounded-lg bg-stone-900 text-stone-300 group-hover:text-amber-400">
                        <Edit3 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-stone-200 group-hover:text-amber-400">Cambiar contraseña</p>
                        <p className="text-[10px] text-stone-500">Crear una nueva contraseña de acceso.</p>
                      </div>
                    </button>
                  </div>
                  <div className="pt-2 text-center border-t border-stone-800">
                    <button
                      onClick={() => setIsRecoveryModalOpen(false)}
                      className="text-stone-400 hover:text-stone-200 text-xs transition-colors underline underline-offset-2"
                    >
                      Volver al inicio de sesión
                    </button>
                  </div>
                </div>
              )}

              {recoveryStep === 'recover' && (
                <form onSubmit={handleRecoverySubmit} className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    Ingresa el correo o número de celular registrado en el sistema <strong>(villasdegranada2026@gmail.com o 3105671212)</strong>. Te enviaremos tu contraseña actual allí.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                      Correo o WhatsApp *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: villasdegranada2026@gmail.com"
                      value={recoveryInput}
                      onChange={(e) => setRecoveryInput(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
                    <button
                      type="button"
                      onClick={() => setRecoveryStep('options')}
                      className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
                    >
                      Volver
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
                    >
                      Enviar Contraseña
                    </button>
                  </div>
                </form>
              )}

              {recoveryStep === 'change' && (
                <form onSubmit={handleRecoverySubmit} className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    Por seguridad, escribe cualquier código simulado de verificación y luego tu nueva contraseña deseada.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                      Código de Verificación *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ingresa cualquier código (ej. 1234)"
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors mb-3"
                    />
                    <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                      Nueva Contraseña *
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="Mínimo 6 caracteres"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
                    <button
                      type="button"
                      onClick={() => setRecoveryStep('options')}
                      className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
                    >
                      Volver
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
                    >
                      Guardar Cambios
                    </button>
                  </div>
                </form>
              )}

              {recoveryStep === 'success' && (
                <div className="space-y-4 text-center">
                  <div className="flex justify-center py-4">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
                  </div>
                  <p className="text-stone-300 text-sm font-medium">
                    Operación realizada correctamente. Si solicitaste cambiar la contraseña, usa la nueva clave para ingresar.
                  </p>
                  <div className="pt-4 border-t border-stone-800">
                    <button
                      type="button"
                      onClick={() => {
                        setIsRecoveryModalOpen(false);
                        setRecoveryStep('options');
                        setRecoveryInput('');
                        setNewPassword('');
                      }}
                      className="w-full px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold transition-all"
                    >
                      Volver e Iniciar Sesión
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </div>,
      document.body
    );
  }

"""

if start_idx != -1 and end_idx != -1:
    content = content[:start_idx] + new_login_screen + content[end_idx:]
    with open('src/components/AdminDashboardModal.tsx', 'w') as f:
        f.write(content)
else:
    print("Could not find markers")
