import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

old_submit = """    if (recoveryStep === 'recover') {
      const cleanInput = recoveryInput.trim();
      const currentPass = localStorage.getItem('VILLAS_ADMIN_PASS') || '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]';
      
      if (recoveryMethod === 'email') {
        if (cleanInput.toLowerCase() !== 'villasdegranada2026@gmail.com') {
          alert('Error: El correo ingresado no coincide con el registrado en el sistema.');
          return;
        }
        // Simulated Email sending (in a real app this uses an API like SendGrid)
        alert(`[SISTEMA AUTOMÁTICO] Enviando correo a ${cleanInput}...\\n\\nAsunto: Recuperación de Contraseña JAC\\nCuerpo: Su contraseña actual de Superusuario es: ${currentPass}`);
      } else {
        if (cleanInput !== '3105671212') {
          alert('Error: El número de WhatsApp no coincide con el registrado en el sistema.');
          return;
        }
        // Simulated WhatsApp sending (in a real app this uses an API like Twilio)
        alert(`[SISTEMA AUTOMÁTICO] Enviando WhatsApp al número ${cleanInput}...\\n\\nMensaje: Hola, solicitaste la recuperación de acceso. Tu contraseña de Superusuario es: ${currentPass}`);
      }
      
      setRecoveryStep('success');
    }"""

new_submit = """    if (recoveryStep === 'recover') {
      const currentPass = localStorage.getItem('VILLAS_ADMIN_PASS') || '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]';
      
      if (recoveryMethod === 'email') {
        alert(`[SISTEMA AUTOMÁTICO] Enviando correo a villasdegranada2026@gmail.com...\\n\\nAsunto: Recuperación de Contraseña JAC\\nCuerpo: Su contraseña actual de Superusuario es: ${currentPass}`);
      } else {
        alert(`[SISTEMA AUTOMÁTICO] Enviando WhatsApp al número 3105671212...\\n\\nMensaje: Hola, solicitaste la recuperación de acceso. Tu contraseña de Superusuario es: ${currentPass}`);
      }
      
      setRecoveryStep('success');
    }"""

if old_submit in content:
    content = content.replace(old_submit, new_submit)

old_ui = """              {recoveryStep === 'recover' && (
                <form onSubmit={handleRecoverySubmit} className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    Selecciona por qué medio deseas recibir tu contraseña actual de acceso.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => { setRecoveryMethod('email'); setRecoveryInput(''); }}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                        recoveryMethod === 'email' ? 'border-amber-500 bg-amber-500/10 text-amber-400' : 'border-stone-700 bg-stone-900 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      <Mail className="w-5 h-5" />
                      <span className="text-xs font-bold">Correo Electrónico</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { setRecoveryMethod('whatsapp'); setRecoveryInput(''); }}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                        recoveryMethod === 'whatsapp' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-stone-700 bg-stone-900 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      <Phone className="w-5 h-5" />
                      <span className="text-xs font-bold">WhatsApp</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                      {recoveryMethod === 'email' ? 'Correo Registrado *' : 'Número de WhatsApp Registrado *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={recoveryMethod === 'email' ? 'Ingresa: villasdegranada2026@gmail.com' : 'Ingresa: 3105671212'}
                      value={recoveryInput}
                      onChange={(e) => setRecoveryInput(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>"""

new_ui = """              {recoveryStep === 'recover' && (
                <form onSubmit={handleRecoverySubmit} className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    Selecciona por qué medio deseas recibir tu contraseña actual de acceso.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => { setRecoveryMethod('email'); }}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                        recoveryMethod === 'email' ? 'border-amber-500 bg-amber-500/10 text-amber-400' : 'border-stone-700 bg-stone-900 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      <Mail className="w-5 h-5" />
                      <span className="text-xs font-bold">Correo Electrónico</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { setRecoveryMethod('whatsapp'); }}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                        recoveryMethod === 'whatsapp' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-stone-700 bg-stone-900 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      <Phone className="w-5 h-5" />
                      <span className="text-xs font-bold">WhatsApp</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                      {recoveryMethod === 'email' ? 'Correo Registrado (Automático)' : 'Número de WhatsApp Registrado (Automático)'}
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={recoveryMethod === 'email' ? 'villasdegranada2026@gmail.com' : '3105671212'}
                      className="w-full px-4 py-3 rounded-xl bg-stone-900/50 border border-stone-800 text-stone-400 text-xs cursor-not-allowed select-none focus:outline-none transition-colors"
                    />
                  </div>"""

if old_ui in content:
    content = content.replace(old_ui, new_ui)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
