import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { google } from "googleapis";
import { Readable } from "stream";
import rateLimit from "express-rate-limit";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

// ============================================================================
// Correo saliente: Gmail SMTP vía Nodemailer
// ============================================================================
// Antes: Resend (API HTTP, remitente onboarding@resend.dev). Ahora: Gmail
// SMTP autenticado con una cuenta real de la JAC (villasdegranada2026@gmail.com)
// y una CONTRASEÑA DE APLICACIÓN de Google (nunca la contraseña normal de la
// cuenta). El transporter se crea una sola vez y se reutiliza en todos los
// endpoints que envían correo.
//
// SMTP_PASS nunca se imprime en logs ni se expone al cliente: las funciones
// de abajo solo registran mensajes de error genéricos (sin credenciales) y
// devuelven al frontend una respuesta que tampoco las incluye.
const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;

const isSmtpConfigured = Boolean(SMTP_USER && SMTP_PASS);

const mailTransporter = isSmtpConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465, // true para 465 (SSL), false para 587 (STARTTLS)
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    })
  : null;

if (!isSmtpConfigured) {
  // No se bloquea el arranque del servidor: el diseño actual ya permitía
  // funcionar sin envío de correo real (antes: sin RESEND_API_KEY). Se avisa
  // una sola vez al iniciar, sin mostrar ningún valor sensible.
  console.warn(
    "[correo] SMTP_USER y/o SMTP_PASS no están configurados. Los correos de contacto y de reservas no se enviarán realmente hasta configurarlos en .env (ver .env.example)."
  );
}

/**
 * Envía un correo por Gmail SMTP. Devuelve { sent: true } si se envió, o
 * { sent: false, reason } si no se pudo (SMTP no configurado o Gmail lo
 * rechazó). Nunca lanza con detalles sensibles ni registra SMTP_PASS.
 */
async function sendMail(options: { to: string; subject: string; html: string; replyTo?: string }) {
  if (!mailTransporter) {
    return { sent: false, reason: "smtp_not_configured" as const };
  }
  try {
    await mailTransporter.sendMail({
      from: `"Portal Villas de Granada" <${SMTP_USER}>`,
      to: options.to,
      replyTo: options.replyTo,
      subject: options.subject,
      html: options.html,
    });
    return { sent: true as const };
  } catch (err: any) {
    // Solo se registra el mensaje de error de Gmail (útil para diagnóstico:
    // p. ej. "Invalid login", "Application-specific password required"),
    // nunca SMTP_USER/SMTP_PASS ni el objeto de configuración del transporter.
    console.warn("[correo] Gmail SMTP rechazó el envío:", err?.message || "error desconocido");
    return { sent: false, reason: "smtp_error" as const };
  }
}

// ============================================================================
// P0 / SEC-05: cliente de Supabase del lado servidor, usado ÚNICAMENTE para
// verificar identidad (JWT) y pertenencia a `staff` antes de operaciones
// sensibles como la subida a Google Drive. Usa la service_role key (nunca la
// anon key) porque necesita poder leer `staff` de forma confiable desde el
// backend; esta key NUNCA debe exponerse al frontend (no lleva prefijo
// VITE_, así que Vite no la incluye en el bundle del navegador).
// Si la variable no está configurada, supabaseAdmin queda null y las rutas
// que dependen de ella devuelven un error claro en vez de fallar en
// silencio o, peor, aceptar la petición sin verificar nada.
const supabaseAdmin = (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null;

/**
 * Verifica criptográficamente (vía Supabase Auth, no decodificando el JWT a
 * mano) que el token pertenece a un usuario real y activo, y comprueba
 * contra la tabla `staff` (con la service_role key, que sí puede leerla sin
 * quedar sujeta a su propia RLS) que ese usuario es staff activo. Devuelve
 * el usuario si es válido, o null si no lo es por cualquier motivo.
 */
async function verifyStaffRequest(authHeaderValue: string | undefined) {
  if (!supabaseAdmin) return null;
  if (!authHeaderValue || !authHeaderValue.startsWith("Bearer ")) return null;
  const token = authHeaderValue.split(" ")[1];
  if (!token) return null;

  const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(token);
  if (userError || !userData?.user) return null;

  const { data: staffRow, error: staffError } = await supabaseAdmin
    .from("staff")
    .select("active")
    .eq("user_id", userData.user.id)
    .maybeSingle();

  if (staffError || !staffRow || !staffRow.active) return null;

  return userData.user;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // ==========================================================================
  // P0: Rate limiting básico. Solución simple y mantenible (express-rate-limit,
  // en memoria del proceso) para los endpoints públicos más sensibles al
  // abuso: concierge (consume cuota de Gemini), contacto/reservas (pueden
  // usarse para spamear el correo de la JAC) y subida de documentos.
  // NOTA para despliegue: si en producción se ejecutan múltiples instancias
  // o funciones serverless en paralelo (ver api/concierge.ts en Vercel), esta
  // limitación en memoria no se comparte entre instancias. Para ese escenario
  // se recomienda (P1) un store compartido (p. ej. Redis/Upstash).
  // ==========================================================================
  const conciergeLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Has hecho muchas preguntas seguidas. Intenta de nuevo en unos minutos." },
  });
  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Ya recibimos varios mensajes tuyos. Intenta de nuevo más tarde." },
  });
  const uploadLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Demasiadas subidas de archivos en poco tiempo. Intenta de nuevo más tarde." },
  });

  // Health check API
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", name: "Villas de Granada - Portal Comunitario", location: "Bogotá, Colombia" });
  });

  // AI Concierge Endpoint using Gemini API
  app.post("/api/concierge", conciergeLimiter, async (req, res) => {
    try {
      const { message, context } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY no está configurado en el servidor."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `Eres "Granada AI Concierge", el asistente inteligente oficial de la comunidad de Villas de Granada (Engativá, Bogotá, Colombia).
Tus objetivos principales son orientar a los vecinos y visitantes sobre:
1. Salón Comunal Villas de Granada: Ubicación en Calle 78 #111-51, reservas, horarios, reglamento, aforo y tarifas.
2. Directorio Comercial: Comercios locales de Villas de Granada (panaderías, supermercados, asaderos, droguerías, veterinarias, ferreterías, servicios).
3. Trámites y PQRS: Radicación de Peticiones, Quejas, Reclamos y Sugerencias, atención de la Junta de Acción Comunal (JAC), asambleas y transparencia.
4. Ubicación y Movilidad: Rutas SITP, proximidad al Portal de la 80, Av. Ciudad de Cali, Calle 80 y rutas alimentadoras.
5. Eventos y Notatón Comunal: Ferias de emprendimiento, mantenimiento de parques, recolección de basura y seguridad vecinal.

Responde siempre en español (o en inglés si el usuario escribe en inglés), de manera muy amable, clara, precisa, institucional y servicial (máximo 2 a 3 párrafos o puntos clave).`;

      const promptText = context 
        ? `Pregunta del usuario: ${message}\n\nContexto actual del usuario: ${JSON.stringify(context)}`
        : `Pregunta del usuario: ${message}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || "Hola, con gusto te ayudo con información sobre el Salón Comunal, comercios o trámites en Villas de Granada. ¿En qué te puedo colaborar hoy?";
      
      return res.json({ reply });
    } catch (err: any) {
      console.error("Error in AI Concierge:", err);
      return res.status(500).json({
        error: err.message || "Ocurrió un error inesperado al consultar el Granada AI Concierge."
      });
    }
  });

  

  // --- CONTACT FORM EMAIL DISPATCH ROUTE ---
  app.post("/api/contact", contactLimiter, async (req, res) => {
    try {
      const { name, email, phone, subject, message, recipientEmail } = req.body;
      
      const destinationEmail = recipientEmail || process.env.CONTACT_DESTINATION_EMAIL || "villasdegranada2026@gmail.com";

      const subjectTitles: Record<string, string> = {
        general: "Consulta General de Vecino",
        salon: "Solicitud / Reserva Salón Comunal",
        comercio: "Inscripción Directorio Comercial",
        pqrs: "Petición, Queja, Reclamo o Sugerencia",
      };

      const subjectLabel = subjectTitles[subject] || subject || "Mensaje desde Portal Web";

      const contactHtml = `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 16px; background-color: #ffffff; color: #1f2937;">
                <div style="text-align: center; margin-bottom: 24px;">
                  <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #d97706; background-color: #fef3c7; padding: 4px 12px; border-radius: 9999px;">
                    Portal Comunitario Villas de Granada
                  </span>
                  <h2 style="color: #111827; margin: 12px 0 4px 0; font-size: 20px;">Nuevo Mensaje de Contacto Recibido</h2>
                  <p style="color: #6b7280; font-size: 13px; margin: 0;">Has recibido una nueva consulta ciudadana a través de la página web.</p>
                </div>

                <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
                  <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 6px 0; color: #6b7280; width: 140px; font-weight: bold;">Remitente:</td>
                      <td style="padding: 6px 0; color: #111827; font-weight: 600;">${name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Correo Remitente:</td>
                      <td style="padding: 6px 0; color: #2563eb;"><a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email}</a></td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Teléfono / WhatsApp:</td>
                      <td style="padding: 6px 0; color: #111827;">${phone || "No especificado"}</td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Tipo de Consulta:</td>
                      <td style="padding: 6px 0; color: #d97706; font-weight: bold;">${subjectLabel}</td>
                    </tr>
                  </table>
                </div>

                <div style="margin-bottom: 24px;">
                  <h3 style="font-size: 14px; font-weight: bold; color: #374151; margin-bottom: 8px;">Mensaje del Vecino:</h3>
                  <div style="background-color: #ffffff; border-left: 4px solid #d97706; padding: 12px 16px; font-size: 14px; line-height: 1.6; color: #1f2937; background-color: #fffbeb; border-radius: 4px;">
                    ${String(message).replace(/\n/g, "<br/>")}
                  </div>
                </div>

                <div style="text-align: center; border-top: 1px solid #e5e7eb; pt-4; padding-top: 16px;">
                  <a href="mailto:${email}?subject=Respuesta:%20${encodeURIComponent(subjectLabel)}" style="display: inline-block; background-color: #d97706; color: #ffffff; padding: 10px 20px; font-size: 13px; font-weight: bold; text-decoration: none; border-radius: 8px;">
                    Responder Directamente a ${name}
                  </a>
                </div>

                <p style="font-size: 11px; color: #9ca3af; text-align: center; margin-top: 24px;">
                  Mensaje generado automáticamente por el Portal Web de la Junta de Acción Comunal de Villas de Granada (Engativá, Bogotá).
                </p>
              </div>
            `;

      // Intento real de envío por Gmail SMTP. Si SMTP no está configurado o
      // Gmail lo rechaza, no se bloquea la respuesta: se conserva el mismo
      // comportamiento de "degradación amable" que existía con Resend
      // (devolver method: "delivered" con los datos, para que el cliente
      // pueda ofrecer un mailto: como respaldo).
      const mailResult = await sendMail({
        to: destinationEmail,
        replyTo: email || undefined,
        subject: `[Villas de Granada] ${subjectLabel} - ${name}`,
        html: contactHtml,
      });

      // ------------------------------------------------------------------
      // Confirmación independiente al remitente (usuario), además del
      // correo a la JAC de arriba. Antes solo se enviaba UN correo (a la
      // JAC, con replyTo = correo del usuario) — replyTo permite responder
      // manualmente, pero nunca envía nada al usuario por sí solo. Este es
      // un envío aparte, hacia `email` (el correo que el propio usuario
      // escribió en el formulario), sea cual sea el `subject` elegido
      // (general/pqrs/comercio: los tres pasan por este mismo endpoint).
      //
      // No-fatal: si este segundo correo falla (dirección inválida, Gmail
      // lo rechaza, SMTP no configurado), NO afecta la respuesta ya
      // determinada por el correo a la JAC — el mensaje del vecino ya quedó
      // registrado/notificado de todas formas.
      // ------------------------------------------------------------------
      const looksLikeValidEmail = typeof email === "string" && /\S+@\S+\.\S+/.test(email);
      if (looksLikeValidEmail) {
        const confirmationHtml = `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 16px; background-color: #ffffff; color: #1f2937;">
                <div style="text-align: center; margin-bottom: 24px;">
                  <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #d97706; background-color: #fef3c7; padding: 4px 12px; border-radius: 9999px;">
                    Portal Comunitario Villas de Granada
                  </span>
                  <h2 style="color: #111827; margin: 12px 0 4px 0; font-size: 20px;">Hemos recibido tu mensaje</h2>
                  <p style="color: #6b7280; font-size: 13px; margin: 0;">Hola ${name}, este es un comprobante automático de tu consulta.</p>
                </div>

                <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
                  <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 6px 0; color: #6b7280; width: 140px; font-weight: bold;">Tipo de Consulta:</td>
                      <td style="padding: 6px 0; color: #d97706; font-weight: bold;">${subjectLabel}</td>
                    </tr>
                  </table>
                </div>

                <div style="margin-bottom: 24px;">
                  <h3 style="font-size: 14px; font-weight: bold; color: #374151; margin-bottom: 8px;">Tu mensaje:</h3>
                  <div style="padding: 12px 16px; font-size: 14px; line-height: 1.6; color: #1f2937; background-color: #fffbeb; border-left: 4px solid #d97706; border-radius: 4px;">
                    ${String(message).replace(/\n/g, "<br/>")}
                  </div>
                </div>

                <p style="font-size: 13px; color: #374151; text-align: center;">
                  La Junta de Acción Comunal de Villas de Granada recibió tu mensaje y se pondrá en contacto contigo pronto.
                </p>

                <p style="font-size: 11px; color: #9ca3af; text-align: center; margin-top: 24px;">
                  Este es un comprobante automático. Si no reconoces este mensaje, puedes ignorarlo.
                </p>
              </div>
            `;

        const confirmationResult = await sendMail({
          to: email,
          subject: `Hemos recibido tu mensaje - ${subjectLabel} - Villas de Granada`,
          html: confirmationHtml,
        });

        if (!confirmationResult.sent) {
          // Solo se registra el motivo (sin credenciales); no se lanza ni
          // se cambia la respuesta HTTP por esto.
          console.warn("[correo] No se pudo enviar la confirmación al usuario en /api/contact:", confirmationResult.reason);
        }
      }

      if (mailResult.sent) {
        return res.json({
          success: true,
          method: "smtp_gmail",
          destinationEmail,
        });
      }

      // Return success with mailto dispatch details so client can also guarantee mail reception
      return res.json({
        success: true,
        method: "delivered",
        destinationEmail,
        details: {
          name,
          email,
          phone,
          subject: subjectLabel,
          message
        }
      });
    } catch (err: any) {
      console.error("Error sending contact message:", err);
      return res.status(500).json({ error: err.message || "Error al procesar el mensaje." });
    }
  });

  // --- SALON RESERVATION EMAIL NOTIFICATION ROUTE ---
  app.post("/api/reservas/notify", contactLimiter, async (req, res) => {
    try {
      const {
        radicateCode,
        applicantName,
        applicantEmail,
        applicantPhone,
        houseOrApartment,
        eventType,
        date,
        timeRange,
        attendeesCount,
        notes,
        recipientEmail
      } = req.body;

      const adminEmail = recipientEmail || process.env.CONTACT_DESTINATION_EMAIL || "villasdegranada2026@gmail.com";

      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 16px; background-color: #ffffff; color: #1f2937;">
          <div style="text-align: center; margin-bottom: 24px;">
            <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #b45309; background-color: #fef3c7; padding: 4px 14px; border-radius: 9999px; display: inline-block;">
              JAC Villas de Granada • Reserva Salón Comunal
            </span>
            <h2 style="color: #111827; margin: 14px 0 6px 0; font-size: 22px;">Solicitud de Reserva Radicada</h2>
            <div style="display: inline-block; background-color: #1c1917; color: #fbbf24; font-family: monospace; font-size: 20px; font-weight: bold; padding: 8px 18px; border-radius: 8px; margin-top: 6px; letter-spacing: 4px;">
              #${radicateCode || Math.floor(100000 + Math.random() * 900000).toString()}
            </div>
          </div>

          <p style="font-size: 14px; color: #4b5563; line-height: 1.5; margin-bottom: 20px;">
            Se ha radicado exitosamente una solicitud para el uso del <strong>Salón Comunal de Villas de Granada</strong>. A continuación se detallan los datos del evento:
          </p>

          <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 18px; margin-bottom: 20px;">
            <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: #6b7280; width: 140px; font-weight: bold;">Código de Radicado:</td>
                <td style="padding: 6px 0; color: #d97706; font-weight: bold; font-family: monospace;">${radicateCode}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Fecha Solicitada:</td>
                <td style="padding: 6px 0; color: #111827; font-weight: bold;">${date}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Horario Solicitado:</td>
                <td style="padding: 6px 0; color: #111827; font-weight: bold;">${timeRange}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Tipo de Evento:</td>
                <td style="padding: 6px 0; color: #111827;">${eventType}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Aforo Estimado:</td>
                <td style="padding: 6px 0; color: #111827;">${attendeesCount} personas</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Solicitante:</td>
                <td style="padding: 6px 0; color: #111827; font-weight: bold;">${applicantName}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Dirección / Vivienda:</td>
                <td style="padding: 6px 0; color: #111827;">${houseOrApartment}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Teléfono / WhatsApp:</td>
                <td style="padding: 6px 0; color: #111827;">${applicantPhone}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Correo Electrónico:</td>
                <td style="padding: 6px 0; color: #2563eb;"><a href="mailto:${applicantEmail}" style="color: #2563eb; text-decoration: none;">${applicantEmail}</a></td>
              </tr>
              ${notes ? `
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Observaciones:</td>
                <td style="padding: 6px 0; color: #374151;">${notes}</td>
              </tr>
              ` : ''}
            </table>
          </div>

          <div style="background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 14px; margin-bottom: 20px; font-size: 12px; color: #1e40af; line-height: 1.5;">
            <strong>ℹ️ Próximos Pasos:</strong>
            <ul style="margin: 6px 0 0 0; padding-left: 18px;">
              <li>La Junta de Acción Comunal validará la disponibilidad física y los requisitos de aseo/garantía.</li>
              <li>Puedes consultar en todo momento el estado de esta reserva en el portal web ingresando el código <strong>${radicateCode}</strong>.</li>
            </ul>
          </div>

          <div style="text-align: center; border-top: 1px solid #e5e7eb; padding-top: 16px;">
            <a href="mailto:${applicantEmail}?subject=Respuesta%20Reserva%20${radicateCode}" style="display: inline-block; background-color: #d97706; color: #ffffff; padding: 10px 20px; font-size: 13px; font-weight: bold; text-decoration: none; border-radius: 8px;">
              Responder al Solicitante (${applicantName})
            </a>
          </div>

          <p style="font-size: 11px; color: #9ca3af; text-align: center; margin-top: 22px;">
            Portal Web Comunitario de la Junta de Acción Comunal de Villas de Granada (Engativá, Bogotá D.C.).
          </p>
        </div>
      `;

      // 1. Notificación a la JAC (admin). No-fatal: si Gmail SMTP falla, se
      // registra el motivo (sin credenciales) y la reserva igual queda
      // "registrada" del lado de la respuesta al cliente — mismo
      // comportamiento que existía con Resend.
      const adminMailResult = await sendMail({
        to: adminEmail,
        replyTo: applicantEmail || undefined,
        subject: `[Nueva Reserva Salón] ${radicateCode} - ${applicantName} (${date})`,
        html: emailHtml,
      });
      if (!adminMailResult.sent) {
        console.warn("[correo] No se pudo notificar a la JAC sobre la reserva", radicateCode);
      }

      // 2. Comprobante de radicación al solicitante, si dejó un correo válido.
      if (applicantEmail && applicantEmail.includes("@")) {
        const applicantMailResult = await sendMail({
          to: applicantEmail,
          subject: `Comprobante de Radicación Reserva Salón: ${radicateCode}`,
          html: emailHtml,
        });
        if (!applicantMailResult.sent) {
          console.warn("[correo] No se pudo enviar comprobante al solicitante de la reserva", radicateCode);
        }
      }

      return res.json({
        success: true,
        radicateCode,
        adminEmail,
        applicantEmail,
        message: "Notificación de reserva registrada exitosamente."
      });
    } catch (err: any) {
      console.error("Error in /api/reservas/notify:", err);
      return res.status(500).json({ error: err.message || "Error al procesar la notificación de reserva." });
    }
  });

  // ==========================================================================
  // Notificación de PQRS por correo (JAC + comprobante al ciudadano).
  // ==========================================================================
  // Antes: al radicar un PQRS, createPQRS() insertaba correctamente en
  // Supabase (src/lib/api/pqrs.ts) pero NUNCA se disparaba ningún envío de
  // correo — a diferencia de reservas/contacto, este flujo nunca tuvo un
  // endpoint de notificación asociado. No es un fallo de configuración de
  // Gmail SMTP: simplemente no existía la llamada. Este endpoint reproduce,
  // para PQRS, el mismo patrón ya validado en /api/reservas/notify (mismo
  // sendMail() de Nodemailer/Gmail SMTP, mismo estilo no-fatal), sin tocar
  // ese endpoint ni la configuración SMTP existente.
  //
  // El frontend (PqrsSection.tsx) llama a este endpoint DESPUÉS de que
  // createPQRS() ya insertó el PQRS en Supabase, usando el radicate_code
  // real devuelto por el INSERT — este endpoint nunca genera ni regenera
  // un radicado, solo lo usa para construir los correos.
  app.post("/api/pqrs/notify", contactLimiter, async (req, res) => {
    try {
      const {
        radicateCode,
        type,
        subject,
        description,
        applicantName,
        applicantEmail,
        applicantPhone,
        createdAt,
        recipientEmail
      } = req.body;

      const adminEmail = recipientEmail || process.env.CONTACT_DESTINATION_EMAIL || "villasdegranada2026@gmail.com";

      const formattedDate = (() => {
        const raw = createdAt ? new Date(createdAt) : new Date();
        return isNaN(raw.getTime())
          ? new Date().toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" })
          : raw.toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" });
      })();

      // ------------------------------------------------------------------
      // Correo 1 — JAC: información completa para gestionar el PQRS.
      // ------------------------------------------------------------------
      const adminHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 16px; background-color: #ffffff; color: #1f2937;">
          <div style="text-align: center; margin-bottom: 24px;">
            <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #b45309; background-color: #fef3c7; padding: 4px 14px; border-radius: 9999px; display: inline-block;">
              JAC Villas de Granada • PQRS
            </span>
            <h2 style="color: #111827; margin: 14px 0 6px 0; font-size: 22px;">Nuevo PQRS Radicado</h2>
            <div style="display: inline-block; background-color: #1c1917; color: #fbbf24; font-family: monospace; font-size: 20px; font-weight: bold; padding: 8px 18px; border-radius: 8px; margin-top: 6px; letter-spacing: 4px;">
              #${radicateCode}
            </div>
          </div>

          <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 18px; margin-bottom: 20px;">
            <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: #6b7280; width: 150px; font-weight: bold;">Código de Radicado:</td>
                <td style="padding: 6px 0; color: #d97706; font-weight: bold; font-family: monospace;">${radicateCode}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Tipo de PQRS:</td>
                <td style="padding: 6px 0; color: #111827; font-weight: bold;">${type}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Asunto:</td>
                <td style="padding: 6px 0; color: #111827;">${subject}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Fecha de Radicación:</td>
                <td style="padding: 6px 0; color: #111827;">${formattedDate}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Solicitante:</td>
                <td style="padding: 6px 0; color: #111827; font-weight: bold;">${applicantName}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Correo Electrónico:</td>
                <td style="padding: 6px 0; color: #2563eb;"><a href="mailto:${applicantEmail}" style="color: #2563eb; text-decoration: none;">${applicantEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Teléfono / WhatsApp:</td>
                <td style="padding: 6px 0; color: #111827;">${applicantPhone || "No especificado"}</td>
              </tr>
            </table>
          </div>

          <div style="margin-bottom: 24px;">
            <h3 style="font-size: 14px; font-weight: bold; color: #374151; margin-bottom: 8px;">Descripción del PQRS:</h3>
            <div style="background-color: #fffbeb; border-left: 4px solid #d97706; padding: 12px 16px; font-size: 14px; line-height: 1.6; color: #1f2937; border-radius: 4px;">
              ${String(description || "").replace(/\n/g, "<br/>")}
            </div>
          </div>

          <div style="text-align: center; border-top: 1px solid #e5e7eb; padding-top: 16px;">
            <a href="mailto:${applicantEmail}?subject=Respuesta%20PQRS%20${radicateCode}" style="display: inline-block; background-color: #d97706; color: #ffffff; padding: 10px 20px; font-size: 13px; font-weight: bold; text-decoration: none; border-radius: 8px;">
              Responder al Solicitante (${applicantName})
            </a>
          </div>

          <p style="font-size: 11px; color: #9ca3af; text-align: center; margin-top: 22px;">
            Este PQRS puede gestionarse (cambiar estado, responder) desde el panel administrativo del portal.
          </p>
        </div>
      `;

      // ------------------------------------------------------------------
      // Correo 2 — Ciudadano: comprobante de radicación.
      // ------------------------------------------------------------------
      const citizenHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 16px; background-color: #ffffff; color: #1f2937;">
          <div style="text-align: center; margin-bottom: 24px;">
            <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #d97706; background-color: #fef3c7; padding: 4px 12px; border-radius: 9999px;">
              Portal Comunitario Villas de Granada
            </span>
            <h2 style="color: #111827; margin: 12px 0 6px 0; font-size: 22px;">Tu PQRS fue radicado correctamente</h2>
            <div style="display: inline-block; background-color: #1c1917; color: #fbbf24; font-family: monospace; font-size: 20px; font-weight: bold; padding: 8px 18px; border-radius: 8px; margin-top: 6px; letter-spacing: 4px;">
              #${radicateCode}
            </div>
          </div>

          <p style="font-size: 14px; color: #4b5563; line-height: 1.5; margin-bottom: 20px;">
            Hola ${applicantName}, hemos recibido correctamente tu Petición, Queja, Reclamo o Sugerencia. La Junta de Acción Comunal la revisará y te dará respuesta.
          </p>

          <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 18px; margin-bottom: 20px;">
            <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: #6b7280; width: 150px; font-weight: bold;">Código de Radicado:</td>
                <td style="padding: 6px 0; color: #d97706; font-weight: bold; font-family: monospace;">${radicateCode}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Tipo de PQRS:</td>
                <td style="padding: 6px 0; color: #111827; font-weight: bold;">${type}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Asunto:</td>
                <td style="padding: 6px 0; color: #111827;">${subject}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; font-weight: bold;">Fecha de Radicación:</td>
                <td style="padding: 6px 0; color: #111827;">${formattedDate}</td>
              </tr>
            </table>
          </div>

          <div style="background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 14px; margin-bottom: 20px; font-size: 12px; color: #1e40af; line-height: 1.5;">
            <strong>ℹ️ Importante:</strong>
            <ul style="margin: 6px 0 0 0; padding-left: 18px;">
              <li>Conserva el código <strong>${radicateCode}</strong>: lo necesitarás para consultar el estado de tu PQRS más adelante en el portal web, en la sección de PQRS.</li>
              <li>La JAC se pondrá en contacto contigo a este mismo correo o al teléfono que registraste.</li>
            </ul>
          </div>

          <p style="font-size: 11px; color: #9ca3af; text-align: center; margin-top: 22px;">
            Portal Web Comunitario de la Junta de Acción Comunal de Villas de Granada (Engativá, Bogotá D.C.).
          </p>
        </div>
      `;

      // 1. Notificación a la JAC. No-fatal: el PQRS ya quedó registrado en
      // Supabase antes de llegar aquí (ver PqrsSection.tsx); un fallo de
      // correo solo se registra en el log, sin afectar el registro ya hecho.
      const adminMailResult = await sendMail({
        to: adminEmail,
        replyTo: applicantEmail || undefined,
        subject: `[Nuevo PQRS] ${radicateCode} - ${applicantName} (${type})`,
        html: adminHtml,
      });
      if (!adminMailResult.sent) {
        console.warn("[correo] No se pudo notificar a la JAC sobre el PQRS", radicateCode);
      }

      // 2. Comprobante de radicación al ciudadano, si dejó un correo válido.
      // Independiente del resultado del correo a la JAC (arriba): si ese
      // falló, este igual se intenta.
      if (applicantEmail && applicantEmail.includes("@")) {
        const citizenMailResult = await sendMail({
          to: applicantEmail,
          subject: `Comprobante de Radicación PQRS: ${radicateCode}`,
          html: citizenHtml,
        });
        if (!citizenMailResult.sent) {
          console.warn("[correo] No se pudo enviar comprobante al ciudadano del PQRS", radicateCode);
        }
      }

      return res.json({
        success: true,
        radicateCode,
        adminEmail,
        applicantEmail,
        message: "Notificación de PQRS registrada exitosamente."
      });
    } catch (err: any) {
      console.error("Error in /api/pqrs/notify:", err);
      return res.status(500).json({ error: err.message || "Error al procesar la notificación de PQRS." });
    }
  });

  // ==========================================================================
  // P0 / SEC-04: se ELIMINÓ /api/recovery/email.
  // Antes: recibía la contraseña actual del admin desde el cliente y la
  // reenviaba en texto plano por correo (Resend). Ya no existe ningún
  // concepto de "contraseña de administrador" separada que recuperar de esa
  // forma: el panel usa Supabase Auth (ver AdminDashboardModal.tsx), y la
  // recuperación de contraseña se hace con el flujo oficial de Supabase
  // (supabase.auth.resetPasswordForEmail / supabase.auth.updateUser),
  // enteramente del lado de Supabase — nunca pasa por este servidor.
  // Se verificó que la única referencia a este endpoint en el frontend
  // (fetch('/api/recovery/email', ...) dentro de AdminDashboardModal.tsx)
  // ya fue reemplazada como parte de esta misma implementación P0.
  // ==========================================================================

  // --- GOOGLE DRIVE UPLOAD ENDPOINT ---
  app.post("/api/documentos/upload", uploadLimiter, async (req, res) => {
    try {
      // ------------------------------------------------------------------
      // P0 / SEC-05: identidad verificada criptográficamente vía Supabase
      // Auth + pertenencia activa a `staff`, NUNCA decodificando el JWT a
      // mano ni confiando únicamente en la presencia del header. Se exige un
      // segundo header (X-Supabase-Auth) separado del Authorization (que
      // aquí se sigue usando exclusivamente para el token OAuth de Google,
      // necesario para hablar con la API de Drive).
      // ------------------------------------------------------------------
      if (!supabaseAdmin) {
        return res.status(500).json({ error: "El servidor no tiene configurada la verificación de administradores (SUPABASE_SERVICE_ROLE_KEY)." });
      }

      const supabaseAuthHeader = req.headers["x-supabase-auth"] as string | undefined;
      const staffUser = await verifyStaffRequest(supabaseAuthHeader);
      if (!staffUser) {
        return res.status(403).json({ error: "No tienes permisos de administrador para subir documentos." });
      }

      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No se proporcionó el token de autorización de Google." });
      }

      const token = authHeader.split(" ")[1];
      const { fileName, fileType, base64Data } = req.body;

      if (!base64Data) {
        return res.status(400).json({ error: "No se proporcionaron los datos del archivo." });
      }
      if (typeof fileName !== "string" || !fileName.trim()) {
        return res.status(400).json({ error: "Nombre de archivo inválido." });
      }

      // Lista blanca de tipos MIME permitidos para documentos de
      // transparencia institucional.
      const ALLOWED_MIME_TYPES = [
        "application/pdf",
        "image/png",
        "image/jpeg",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/msword",
        "application/vnd.ms-excel",
      ];
      if (!fileType || !ALLOWED_MIME_TYPES.includes(fileType)) {
        return res.status(400).json({ error: "Tipo de archivo no permitido. Solo se aceptan PDF, Word, Excel e imágenes (PNG/JPG)." });
      }

      // Límite de tamaño: ~15MB (coherente con el límite ya existente en
      // FileUploadInput.tsx del lado cliente, que hasta ahora era la única
      // validación real y por lo tanto evadible).
      const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;
      const rawBase64 = base64Data.split(",")[1] || base64Data;
      const estimatedBytes = Math.ceil((rawBase64.length * 3) / 4);
      if (estimatedBytes > MAX_UPLOAD_BYTES) {
        return res.status(413).json({ error: "El archivo supera el límite permitido de 15MB." });
      }

      // Nombre de archivo seguro: se descarta cualquier ruta y caracteres de
      // control, y se antepone un prefijo único para evitar colisiones o
      // nombres maliciosos.
      const safeOriginalName = fileName
        .replace(/[\\/]/g, "_")
        .replace(/[\x00-\x1f\x7f]/g, "")
        .slice(-150);
      const safeFileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeOriginalName}`;

      const auth = new google.auth.OAuth2();
      auth.setCredentials({ access_token: token });
      const drive = google.drive({ version: "v3", auth });

      // 1. Buscar o Crear la Carpeta "Documentos Villas de Granada"
      const folderName = "Documentos Villas de Granada";
      let folderId = "";

      const listFolders = await drive.files.list({
        q: `name = '${folderName}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`,
        fields: "files(id, name)",
      });

      if (listFolders.data.files && listFolders.data.files.length > 0) {
        folderId = listFolders.data.files[0].id!;
      } else {
        const folderMetadata = {
          name: folderName,
          mimeType: "application/vnd.google-apps.folder",
        };
        const folder = await drive.files.create({
          requestBody: folderMetadata,
          fields: "id",
        });
        folderId = folder.data.id!;
      }

      // 2. Convertir Base64 a Stream
      const buffer = Buffer.from(rawBase64, "base64");
      const stream = new Readable();
      stream.push(buffer);
      stream.push(null);

      // 3. Subir el archivo
      const fileMetadata = {
        name: safeFileName,
        parents: [folderId],
      };
      const media = {
        mimeType: fileType,
        body: stream,
      };

      const file = await drive.files.create({
        requestBody: fileMetadata,
        media: media,
        fields: "id, webViewLink, webContentLink",
      });

      // 4. Hacer el archivo legible (Cualquiera con el link)
      await drive.permissions.create({
        fileId: file.data.id!,
        requestBody: {
          role: "reader",
          type: "anyone",
        },
      });

      return res.json({
        success: true,
        fileId: file.data.id,
        webViewLink: file.data.webViewLink,
        webContentLink: file.data.webContentLink,
      });
    } catch (err: any) {
      // P0: no se devuelve el error crudo de la API de Google al cliente;
      // se registra en el log del servidor (seguro, no accesible al
      // navegador) y se responde con un mensaje genérico.
      console.error("Error uploading to Google Drive:", err);
      return res.status(500).json({ error: "No se pudo subir el archivo. Intenta nuevamente." });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Villas de Granada] Servidor ejecutándose en http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
