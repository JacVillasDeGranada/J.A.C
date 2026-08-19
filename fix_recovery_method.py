import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# 1. Add State
old_states = """  const [recoveryInput, setRecoveryInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');"""
new_states = """  const [recoveryInput, setRecoveryInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [recoveryMethod, setRecoveryMethod] = useState<'email' | 'whatsapp'>('email');"""
if old_states in content:
    content = content.replace(old_states, new_states)
else:
    print("State block not found")

# 2. Update Submit Logic
old_submit = """    if (recoveryStep === 'recover') {
      // Simulate sending to email/whatsapp
      setRecoveryStep('success');
    }"""
new_submit = """    if (recoveryStep === 'recover') {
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
if old_submit in content:
    content = content.replace(old_submit, new_submit)
else:
    print("Submit block not found")

# 3. Update UI
old_ui = """              {recoveryStep === 'recover' && (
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
                  </div>"""
new_ui = """              {recoveryStep === 'recover' && (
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
if old_ui in content:
    content = content.replace(old_ui, new_ui)
else:
    print("UI block not found")

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)

