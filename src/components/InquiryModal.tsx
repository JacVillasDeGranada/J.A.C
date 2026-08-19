import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Villa, Language } from '../types';
import { ModernIcon } from './ModernIcon';
import { X, CalendarCheck, Send, CheckCircle2, Phone, Mail, Landmark } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  preselectedVilla?: Villa | null;
  preselectedLotNumber?: number | null;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  language,
  preselectedVilla,
  preselectedLotNumber
}) => {
  if (!isOpen) return null;

  const isEs = language === 'ES';
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'buying',
    preferredDate: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-stone-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
        >
          <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"   />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <ModernIcon icon={CheckCircle2} size="xl" withBackground={false} className="w-8 h-8"   />
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-100">
              {isEs ? 'Solicitud Recibida' : 'Inquiry Confirmed'}
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm max-w-sm mx-auto font-light">
              {isEs
                ? 'Un asesor patrimonial privado de Villas de Granada se pondrá en contacto en menos de 24 horas.'
                : 'A dedicated private estate advisor from Villas de Granada will contact you within 24 hours.'}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-6 py-3 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs"
            >
              {isEs ? 'Cerrar Ventana' : 'Close Window'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-widest">
              <ModernIcon icon={Landmark} size="sm" withBackground={false} className="w-4 h-4"   />
              <span>{isEs ? 'Atención Privada' : 'Private Concierge Inquiry'}</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-100">
              {isEs ? 'Solicitar Información / Cita' : 'Request Estate Consultation'}
            </h3>

            {preselectedVilla && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-xs">
                {isEs ? 'Consulta sobre: ' : 'Inquiring about: '} <strong>{preselectedVilla.name}</strong>
              </div>
            )}

            {preselectedLotNumber && !preselectedVilla && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-xs">
                {isEs ? 'Consulta sobre Parcela #' : 'Inquiring about Plot #'} <strong>{preselectedLotNumber}</strong>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-stone-400 uppercase mb-1">{isEs ? 'Nombre Completo' : 'Full Name'}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-stone-400 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-stone-400 uppercase mb-1">{isEs ? 'Teléfono' : 'Phone'}</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+34 600 000 000"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-stone-400 uppercase mb-1">{isEs ? 'Tipo de Consulta' : 'Inquiry Type'}</label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="buying">{isEs ? 'Compra de Villa' : 'Villa Purchase'}</option>
                    <option value="rental">{isEs ? 'Alquiler de Lujo' : 'Luxury Vacation Rental'}</option>
                    <option value="custom_build">{isEs ? 'Proyecto a Medida' : 'Custom Build Project'}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-stone-400 uppercase mb-1">{isEs ? 'Fecha Preferida' : 'Preferred Date'}</label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-stone-400 uppercase mb-1">{isEs ? 'Mensaje o Comentario' : 'Notes / Requests'}</label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={isEs ? 'Escribe cualquier consulta o preferencia...' : 'Any custom requirements or schedule details...'}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors mt-4"
            >
              <ModernIcon icon={Send} size="sm" withBackground={false} className="w-4 h-4"   />
              <span>{isEs ? 'Enviar Solicitud Privada' : 'Submit Private Request'}</span>
            </button>
          </form>
        )}

      </div>
    </div>,
    document.body
  );
};
