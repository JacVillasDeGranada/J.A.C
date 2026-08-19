import { GoogleGenAI } from "@google/genai";

export default async function handler(req: any, res: any) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido. Utiliza POST.' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        body = {};
      }
    }

    const { message, context } = body || {};
    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(200).json({
        reply: "⚠️ La API Key de Gemini aún no está activa en tu despliegue de Vercel.\n\nSigue estos pasos rápidos:\n1. Ve a tu proyecto en Vercel (https://vercel.com).\n2. Ve a Deployments -> Selecciona los tres puntos del último despliegue -> Haz clic en 'Redeploy' (Re-desplegar).\n3. Esto cargará la GEMINI_API_KEY que agregaste recientemente en tus variables de entorno."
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
      ? `Pregunta del usuario: ${message || 'Hola'}\n\nContexto actual del usuario: ${JSON.stringify(context)}`
      : `Pregunta del usuario: ${message || 'Hola'}`;

    let reply = "";

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });
      reply = response.text || "";
    } catch (modelError: any) {
      console.warn("Primary model gemini-2.5-flash failed, trying gemini-1.5-flash:", modelError);
      const fallbackResponse = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });
      reply = fallbackResponse.text || "";
    }

    if (!reply) {
      reply = "Hola, con gusto te ayudo con información sobre el Salón Comunal, comercios o trámites en Villas de Granada. ¿En qué te puedo colaborar hoy?";
    }

    return res.status(200).json({ reply });
  } catch (err: any) {
    console.error("Error in Vercel Gemini AI Concierge:", err);
    return res.status(200).json({
      reply: `⚠️ Ocurrió un error al procesar la respuesta con la IA (${err?.message || 'Error de conexión con Gemini'}). Si acabas de agregar la GEMINI_API_KEY en Vercel, por favor haz un 'Redeploy' en el panel de Vercel.`
    });
  }
}
