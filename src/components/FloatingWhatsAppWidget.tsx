import React from 'react';
import { WhatsAppIcon, getWhatsAppUrl } from './SocialIcons';

interface FloatingWhatsAppWidgetProps {
  whatsappNumber?: string;
}

export const FloatingWhatsAppWidget: React.FC<FloatingWhatsAppWidgetProps> = ({
  whatsappNumber = '+57 313 3714155'
}) => {
  const whatsappUrl = getWhatsAppUrl(whatsappNumber);

  return (
    <div className="fixed bottom-6 right-6 z-[9990] flex items-center gap-3 group animate-bounce-slow">
      <div className="hidden sm:flex flex-col text-right bg-stone-900/90 backdrop-blur-md border border-stone-800 px-3.5 py-2 rounded-2xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 pointer-events-none">
        <span className="text-xs font-bold text-stone-100">¿Dudas o Solicitudes?</span>
        <span className="text-[10px] text-emerald-400 font-medium">Chatea por WhatsApp</span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Abrir chat de WhatsApp con la JAC Villas de Granada"
        className="relative p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-stone-950 shadow-[0_10px_25px_rgba(16,185,129,0.4)] hover:shadow-[0_15px_35px_rgba(16,185,129,0.6)] transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-300 rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-300 rounded-full border-2 border-stone-950" />
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
};
