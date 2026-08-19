import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Make handleRecoverySubmit async
old_submit_start = "  const handleRecoverySubmit = (e: React.FormEvent) => {"
new_submit_start = "  const handleRecoverySubmit = async (e: React.FormEvent) => {"
if old_submit_start in content:
    content = content.replace(old_submit_start, new_submit_start)

old_recover = """    if (recoveryStep === 'recover') {
      const currentPass = localStorage.getItem('VILLAS_ADMIN_PASS') || '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]';
      
      if (recoveryMethod === 'email') {
        alert(`[SISTEMA AUTOMÁTICO] Enviando correo a villasdegranada2026@gmail.com...\\n\\nAsunto: Recuperación de Contraseña JAC\\nCuerpo: Su contraseña actual de Superusuario es: ${currentPass}`);
      } else {
        alert(`[SISTEMA AUTOMÁTICO] Enviando WhatsApp al número 3105671212...\\n\\nMensaje: Hola, solicitaste la recuperación de acceso. Tu contraseña de Superusuario es: ${currentPass}`);
      }
      
      setRecoveryStep('success');
    }"""

new_recover = """    if (recoveryStep === 'recover') {
      const currentPass = localStorage.getItem('VILLAS_ADMIN_PASS') || '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]';
      
      try {
        if (recoveryMethod === 'email') {
          const res = await fetch('/api/recovery/email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'villasdegranada2026@gmail.com', password: currentPass })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Error al enviar correo');
        } else {
          const res = await fetch('/api/recovery/whatsapp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: '3105671212', password: currentPass })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Error al enviar WhatsApp');
        }
        
        setRecoveryStep('success');
      } catch (err: any) {
        alert("⚠️ Hubo un error al enviar: " + err.message + "\\n\\nNota: Asegúrate de haber configurado las API Keys (RESEND_API_KEY o CALLMEBOT_API_KEY) en las Variables de Entorno (.env).");
      }
    }"""

if old_recover in content:
    content = content.replace(old_recover, new_recover)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
