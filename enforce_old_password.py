import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# 1. Add currentPasswordInput state
old_states = """  const [recoveryInput, setRecoveryInput] = useState('');
  const [newPassword, setNewPassword] = useState('');"""
new_states = """  const [recoveryInput, setRecoveryInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');"""
if old_states in content:
    content = content.replace(old_states, new_states)


# 2. Update handleRecoverySubmit
old_submit = """  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (recoveryStep === 'options') return;
    if (recoveryStep === 'recover') {
      // Simulate sending to email/whatsapp
      setRecoveryStep('success');
    }
    if (recoveryStep === 'change') {
      if (newPassword.length < 6) {
        alert('La nueva contraseña debe tener al menos 6 caracteres.');
        return;
      }
      localStorage.setItem('VILLAS_ADMIN_PASS', newPassword);
      setRecoveryStep('success');
    }
  };"""

new_submit = """  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (recoveryStep === 'options') return;
    if (recoveryStep === 'recover') {
      // Simulate sending to email/whatsapp
      setRecoveryStep('success');
    }
    if (recoveryStep === 'change') {
      const currentPass = localStorage.getItem('VILLAS_ADMIN_PASS') || '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]';
      if (currentPasswordInput !== currentPass) {
        alert('La contraseña actual ingresada es incorrecta.');
        return;
      }
      if (newPassword.length < 6) {
        alert('La nueva contraseña debe tener al menos 6 caracteres.');
        return;
      }
      localStorage.setItem('VILLAS_ADMIN_PASS', newPassword);
      setRecoveryStep('success');
    }
  };"""
if old_submit in content:
    content = content.replace(old_submit, new_submit)

# 3. Update the JSX for change password
old_change_jsx = """              {recoveryStep === 'change' && (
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
                  </div>"""

new_change_jsx = """              {recoveryStep === 'change' && (
                <form onSubmit={handleRecoverySubmit} className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    Por seguridad, ingresa tu contraseña actual antes de establecer una nueva.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                      Contraseña Actual *
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="Ingresa tu contraseña actual"
                      value={currentPasswordInput}
                      onChange={(e) => setCurrentPasswordInput(e.target.value)}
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
                  </div>"""
if old_change_jsx in content:
    content = content.replace(old_change_jsx, new_change_jsx)

# 4. Add reset for currentPasswordInput on success
old_success = """                        setRecoveryInput('');
                        setNewPassword('');
                      }}
                      className="w-full px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold transition-all"
                    >"""
new_success = """                        setRecoveryInput('');
                        setNewPassword('');
                        setCurrentPasswordInput('');
                      }}
                      className="w-full px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold transition-all"
                    >"""
if old_success in content:
    content = content.replace(old_success, new_success)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)

