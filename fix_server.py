import re

with open('server.ts', 'r') as f:
    content = f.read()

import_statement = 'import { Resend } from "resend";\\n'
if 'from "resend"' not in content:
    content = content.replace('import dotenv from "dotenv";', import_statement + 'import dotenv from "dotenv";')

new_routes = """

  // --- PASSWORD RECOVERY ROUTES ---
  app.post("/api/recovery/email", async (req, res) => {
    try {
      const { email, password } = req.body;
      const resendKey = process.env.RESEND_API_KEY;
      
      if (!resendKey) {
        return res.status(500).json({ error: "El sistema no tiene configurada la clave API de Resend (Email)." });
      }

      const resendClient = new Resend(resendKey);
      
      const { data, error } = await resendClient.emails.send({
        from: 'JAC Villas de Granada <onboarding@resend.dev>', // Resend uses onboarding@resend.dev for free unverified domains
        to: email, // Note: In free tier, this MUST be the email address you verified on Resend
        subject: 'Recuperación de Contraseña - JAC Villas de Granada',
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #d97706;">Junta de Acción Comunal - Villas de Granada</h2>
            <p>Hola,</p>
            <p>Has solicitado la recuperación de tu acceso administrativo (Superusuario).</p>
            <p style="padding: 15px; background-color: #f3f4f6; border-left: 4px solid #d97706; font-size: 18px;">
              Tu contraseña actual es: <strong>${password}</strong>
            </p>
            <p>Por motivos de seguridad, te recomendamos cambiarla periódicamente desde el panel.</p>
            <br/>
            <p style="font-size: 12px; color: #666;">Sistema Automático JAC Villas de Granada 2026</p>
          </div>
        `
      });

      if (error) {
        return res.status(400).json({ error: error.message });
      }
      return res.json({ success: true, data });
    } catch (err: any) {
      return res.status(500).json({ error: err.message || "Error al enviar el correo." });
    }
  });

  app.post("/api/recovery/whatsapp", async (req, res) => {
    try {
      const { phone, password } = req.body;
      const callmebotKey = process.env.CALLMEBOT_API_KEY;
      
      if (!callmebotKey) {
        return res.status(500).json({ error: "El sistema no tiene configurada la clave API de CallMeBot (WhatsApp)." });
      }

      // CallMeBot requires the exact phone number (with country code, e.g., +573105671212 for Colombia)
      // We will ensure the phone number has +57 if not provided
      let formattedPhone = phone.replace(/\\D/g, '');
      if (formattedPhone.startsWith('3') && formattedPhone.length === 10) {
        formattedPhone = '57' + formattedPhone; // Add Colombia country code by default if length is 10
      } else if (!formattedPhone.startsWith('57') && formattedPhone.length === 10) {
          formattedPhone = '57' + formattedPhone; 
      }

      const textMessage = encodeURIComponent(`*JAC Villas de Granada* 🏘️\\nHola, tu contraseña actual de Superusuario es: *${password}*`);
      
      // CallMeBot Free API
      const response = await fetch(`https://api.callmebot.com/whatsapp.php?phone=${formattedPhone}&text=${textMessage}&apikey=${callmebotKey}`);
      
      if (!response.ok) {
        return res.status(400).json({ error: "Error enviando WhatsApp mediante CallMeBot. Verifique la API Key y el número." });
      }

      return res.json({ success: true });
    } catch (err: any) {
      return res.status(500).json({ error: err.message || "Error al enviar WhatsApp." });
    }
  });

  // Vite middleware setup"""

if '// --- PASSWORD RECOVERY ROUTES ---' not in content:
    content = content.replace('// Vite middleware setup', new_routes)

with open('server.ts', 'w') as f:
    f.write(content)
