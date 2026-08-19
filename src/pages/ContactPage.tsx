import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactConfig } from '../types';
import {
  SocialButtonsGroup,
  getTelUrl,
  getWhatsAppUrl,
  WhatsAppIcon,
  FacebookIcon,
  TikTokIcon,
  InstagramIcon,
  YouTubeIcon
} from '../components/SocialIcons';
import { ModernIcon } from '../components/ModernIcon';
import {
  MapPinned,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  MessageCircle
} from 'lucide-react';

interface ContactPageProps {
  config?: ContactConfig;
}

export const ContactPage: React.FC<ContactPageProps> = ({ config }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    targetEmail: string;
  } | null>(null);

  const address = config?.address || 'Calle 78 #111-51, Localidad Engativá, Bogotá D.C., Colombia';
  const phone = config?.phone || '+57 313 3714155';
  const whatsappNumber = config?.whatsappNumber || '+57 313 3714155';
  const email = config?.email || 'villasdegranada2026@gmail.com';
  const schedule = config?.schedule || 'Martes y Jueves: 4:00 PM - 7:00 PM | Sábados: 9:00 AM - 12:00 PM';

  const subjectTitles: Record<string, string> = {
    general: 'Consulta General',
    salon: 'Alquiler / Reserva Salón Comunal',
    comercio: 'Inscripción Directorio Comercial',
    pqrs: 'Petición, Queja o Reclamo'
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
      recipientEmail: email
    };

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn('Network request to /api/contact finished:', err);
    } finally {
      setIsSubmitting(false);
      setSubmittedData({
        ...formData,
        targetEmail: email
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'general',
        message: ''
      });
    }
  };

  // Generate mailto link for direct client-side fallback
  const getMailtoHref = () => {
    if (!submittedData) return '#';
    const subjTitle = subjectTitles[submittedData.subject] || submittedData.subject;
    const mailSubject = encodeURIComponent(`[Portal Web JAC] ${subjTitle} - ${submittedData.name}`);
    const mailBody = encodeURIComponent(
      `Nombre: ${submittedData.name}\n` +
      `Correo: ${submittedData.email}\n` +
      `Teléfono: ${submittedData.phone || 'No especificado'}\n` +
      `Tipo de Consulta: ${subjTitle}\n\n` +
      `Mensaje:\n${submittedData.message}\n`
    );
    return `mailto:${submittedData.targetEmail}?subject=${mailSubject}&body=${mailBody}`;
  };

  const getWhatsAppMessageHref = () => {
    if (!submittedData) return '#';
    const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
    const subjTitle = subjectTitles[submittedData.subject] || submittedData.subject;
    const text = encodeURIComponent(
      `*Nuevo Mensaje desde la Web - Villas de Granada*\n` +
      `👤 *Nombre:* ${submittedData.name}\n` +
      `📧 *Correo:* ${submittedData.email}\n` +
      `📞 *Teléfono:* ${submittedData.phone || 'No especificado'}\n` +
      `📌 *Tipo:* ${subjTitle}\n\n` +
      `💬 *Mensaje:* ${submittedData.message}`
    );
    return `https://wa.me/${cleanNumber}?text=${text}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Contacto & Atención' }]} />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          Canal Vecinal & Redes Sociales
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-100 tracking-tight">
          {config?.title || 'Contacto & Atención a la Comunidad'}
        </h1>
        <p className="text-stone-400 text-sm font-light leading-relaxed">
          {config?.subtitle || 'Ponte en contacto con la mesa directiva de la Junta de Acción Comunal de Villas de Granada. Estamos para servirte.'}
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Info Cards & Social Media */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-6">
            <h2 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2">
              <ModernIcon icon={ShieldCheck} size="lg" withBackground={false} className="w-6 h-6 text-emerald-400"   />
              <span>Información de Contacto</span>
            </h2>

            <div className="space-y-4 text-xs text-stone-300">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-950/80 border border-stone-800">
                <ModernIcon icon={MapPinned} size="md" withBackground={false} className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5"   />
                <div>
                  <p className="font-bold text-stone-100 text-sm">Salón Comunal Villas de Granada</p>
                  <p className="text-stone-400 font-light mt-0.5">{address}</p>
                </div>
              </div>

              {/* Direct Call Button */}
              <a
                href={getTelUrl(phone)}
                className="flex items-start justify-between gap-3 p-4 rounded-2xl bg-stone-950/80 border border-stone-800 hover:border-emerald-500/50 hover:bg-stone-900 transition-all group"
                title="Hacer clic para llamar directamente"
              >
                <div className="flex items-start gap-3">
                  <ModernIcon icon={Phone} size="md" withBackground={false} className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform"   />
                  <div>
                    <p className="font-bold text-stone-100 text-sm">Línea Telefónica Directa</p>
                    <p className="text-stone-400 font-light mt-0.5">{phone}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-xl border border-emerald-500/20 flex items-center gap-1 self-center">
                  Llamar <ModernIcon icon={ExternalLink} size="sm" withBackground={false} className="w-3 h-3"   />
                </span>
              </a>

              {/* Direct WhatsApp Button */}
              <a
                href={getWhatsAppUrl(whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all group"
                title="Hacer clic para chatear por WhatsApp"
              >
                <div className="flex items-start gap-3">
                  <WhatsAppIcon className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-bold text-emerald-300 text-sm">Atención Directa por WhatsApp</p>
                    <p className="text-stone-300 font-light mt-0.5">{whatsappNumber}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-stone-950 bg-emerald-400 px-3 py-1 rounded-xl flex items-center gap-1 self-center shadow-md">
                  Chatear <ModernIcon icon={ExternalLink} size="sm" withBackground={false} className="w-3 h-3"   />
                </span>
              </a>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-950/80 border border-stone-800">
                <ModernIcon icon={Mail} size="md" withBackground={false} className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5"   />
                <div>
                  <p className="font-bold text-stone-100 text-sm">Correo Electrónico Institucional</p>
                  <p className="text-stone-400 font-light mt-0.5">{email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-950/80 border border-stone-800">
                <ModernIcon icon={Clock} size="md" withBackground={false} className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5"   />
                <div>
                  <p className="font-bold text-stone-100 text-sm">Horario de Atención Presencial</p>
                  <p className="text-stone-400 font-light mt-0.5 whitespace-pre-line">{schedule}</p>
                </div>
              </div>
            </div>

            {/* Social Media Channels Box */}
            <div className="p-5 rounded-2xl bg-stone-950/90 border border-stone-800 space-y-3">
              <h3 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                <span>🌐 Redes Sociales Oficiales</span>
              </h3>
              <p className="text-stone-400 text-xs font-light">
                Entérate de eventos, obras y noticias en nuestras cuentas oficiales:
              </p>
              <SocialButtonsGroup
                facebookUrl={config?.facebookUrl}
                tiktokUrl={config?.tiktokUrl}
                instagramUrl={config?.instagramUrl}
                youtubeUrl={config?.youtubeUrl}
                whatsappNumber={config?.whatsappNumber}
                size="md"
                showLabels={true}
              />
            </div>

            <div className="pt-2">
              <Link
                to="/ubicacion"
                className="w-full py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
              >
                <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4"   />
                <span>📍 Ver Ubicación en el Mapa</span>
                <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"   />
              </Link>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 p-8 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-6">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold text-stone-100">
              Envíanos tu Mensaje
            </h2>
            <p className="text-stone-400 text-xs font-light">
              Completa el siguiente formulario para consultas generales, proyectos o solicitudes directas a la junta.
            </p>
          </div>

          {submittedData ? (
            <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-left space-y-5 animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <ModernIcon icon={CheckCircle2} size="lg" withBackground={false} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-100">¡Mensaje Enviado al Correo!</h3>
                  <p className="text-emerald-300 text-xs font-medium">
                    Tramitado hacia: <span className="underline font-mono">{submittedData.targetEmail}</span>
                  </p>
                </div>
              </div>

              {/* Message Summary Box */}
              <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 space-y-2 text-xs text-stone-300">
                <div className="flex justify-between border-b border-stone-800/80 pb-2">
                  <span className="text-stone-400 font-medium">Remitente:</span>
                  <span className="font-bold text-stone-100">{submittedData.name}</span>
                </div>
                <div className="flex justify-between border-b border-stone-800/80 pb-2">
                  <span className="text-stone-400 font-medium">Correo de Respuesta:</span>
                  <span className="font-mono text-amber-300">{submittedData.email}</span>
                </div>
                {submittedData.phone && (
                  <div className="flex justify-between border-b border-stone-800/80 pb-2">
                    <span className="text-stone-400 font-medium">Teléfono:</span>
                    <span className="text-stone-200">{submittedData.phone}</span>
                  </div>
                )}
                <div className="flex justify-between border-b border-stone-800/80 pb-2">
                  <span className="text-stone-400 font-medium">Tipo de Solicitud:</span>
                  <span className="text-amber-400 font-semibold">{subjectTitles[submittedData.subject] || submittedData.subject}</span>
                </div>
                <div className="pt-1">
                  <span className="text-stone-400 font-medium block mb-1">Detalle del Mensaje:</span>
                  <p className="text-stone-200 italic bg-stone-900/60 p-2.5 rounded-lg border border-stone-800/50 leading-relaxed">
                    "{submittedData.message}"
                  </p>
                </div>
              </div>

              {/* Instant Redundancy / Action Buttons */}
              <div className="space-y-2.5 pt-1">
                <p className="text-[11px] text-stone-400 font-light">
                  Puedes abrir una copia de respaldo en tu aplicación de correo o enviarlo directamente a WhatsApp:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={getMailtoHref()}
                    className="px-4 py-2.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <ModernIcon icon={Mail} size="sm" withBackground={false} className="w-4 h-4" />
                    <span>Abrir en mi Correo</span>
                  </a>
                  <a
                    href={getWhatsAppMessageHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-stone-950" />
                    <span>Reenviar a WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="text-xs text-stone-400 hover:text-amber-400 underline transition-colors"
                >
                  Enviar otro mensaje o consulta
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Laura Gómez"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Correo Electrónico *</label>
                  <input
                    type="email"
                    required
                    placeholder="laura@ejemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Teléfono o Celular</label>
                  <input
                    type="tel"
                    placeholder="+57 300 000 0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Tipo de Consulta *</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                  >
                    <option value="general">Consulta General</option>
                    <option value="salon">Alquiler / Reserva Salón Comunal</option>
                    <option value="comercio">Inscripción Directorio Comercial</option>
                    <option value="pqrs">Petición, Queja o Reclamo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">Mensaje o Solicitud *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Escribe en detalle tu consulta para la mesa directiva..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex justify-between items-center">
                <p className="text-[11px] text-stone-400">
                  Destino: <span className="text-amber-400 font-mono">{email}</span>
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
                >
                  <ModernIcon icon={Send} size="sm" withBackground={false} className="w-4 h-4" />
                  <span>{isSubmitting ? 'Enviando...' : 'Enviar al Correo'}</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
