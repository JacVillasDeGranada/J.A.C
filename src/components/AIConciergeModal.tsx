import React, { useState, useRef, useEffect } from 'react';
import { ModernIcon } from './ModernIcon';
import { createPortal } from 'react-dom';
import { Bot, Send, UserRound, X, Sparkles, Landmark, Loader2 } from 'lucide-react';

interface AIConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: string;
  selectedVillaContext?: any;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

export const AIConciergeModal: React.FC<AIConciergeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: '¡Hola! Soy Granada AI, tu asistente inteligente del portal vecinal. ¿En qué te puedo ayudar hoy? Puedo resolver tus dudas sobre el Salón Comunal, alquiler, comercios del barrio, radicación de PQRS o transporte hacia Villas de Granada.'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsgText = input.trim();
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userMsgText
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsgText,
          context: { community: 'Villas de Granada, Engativá, Bogotá' }
        })
      });

      let botMsgText = '';
      try {
        const data = await res.json();
        botMsgText = data.reply || data.error || 'Disculpa, no pude procesar la consulta en este momento. Inténtalo nuevamente.';
      } catch (jsonErr) {
        botMsgText = '⚠️ Respuesta inesperada del servidor. Si agregaste la GEMINI_API_KEY recientemente en Vercel, por favor realiza un "Redeploy" en Vercel -> Deployments para aplicar los cambios.';
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: botMsgText
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: '⚠️ Ocurrió un problema de conexión con el servidor. Si acabas de agregar la GEMINI_API_KEY en Vercel, recuerda ir a tu panel de Vercel -> Deployments -> Redeploy para que Vercel cargue la nueva variable de entorno.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    '¿Cuál es el aforo y normas del Salón Comunal?',
    '¿Cómo puedo radicar una sugerencia o PQRS?',
    '¿Qué rutas de transporte llegan a Villas de Granada?',
    '¿Cómo inscribo mi negocio en el directorio?'
  ];

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl h-[80vh] rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl flex flex-col overflow-hidden text-left">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-stone-950/80 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10">
              <ModernIcon icon={Bot} size="md" withBackground={false} className="w-5 h-5"  />
            </div>
            <div>
              <h3 className="font-serif font-bold text-stone-100 text-base flex items-center gap-1.5">
                <span>Granada AI Concierge</span>
                <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
              </h3>
              <p className="text-[11px] text-stone-400">Asistente Virtual • Villas de Granada, Bogotá</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
          >
            <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"  />
          </button>
        </div>

        {/* Quick Question Chips */}
        <div className="px-4 py-2 bg-stone-950/40 border-b border-stone-800/80 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {quickQuestions.map((q) => (
            <button
              key={q}
              onClick={() => {
                setInput(q);
              }}
              className="px-3 py-1 rounded-full text-[11px] font-medium bg-stone-800/80 hover:bg-amber-500/20 hover:text-amber-300 text-stone-300 border border-stone-700/60 whitespace-nowrap transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${
                m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs flex-shrink-0 ${
                  m.sender === 'user'
                    ? 'bg-amber-500 text-stone-950 font-bold'
                    : 'bg-stone-800 text-amber-400 border border-stone-700'
                }`}
              >
                {m.sender === 'user' ? <ModernIcon icon={UserRound} size="sm" withBackground={false} className="w-4 h-4"  /> : <ModernIcon icon={Bot} size="sm" withBackground={false} className="w-4 h-4"  />}
              </div>

              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed max-w-[82%] font-light whitespace-pre-line ${
                  m.sender === 'user'
                    ? 'bg-amber-500/15 border border-amber-500/30 text-stone-100 rounded-tr-none'
                    : 'bg-stone-950 border border-stone-800 text-stone-200 rounded-tl-none shadow-md'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium p-3 rounded-xl bg-stone-950 border border-stone-800 w-fit">
              <ModernIcon icon={Loader2} size="sm" withBackground={false} className="w-4 h-4 animate-spin"  />
              <span>Granada AI está consultando la información...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form Footer */}
        <form onSubmit={handleSend} className="p-4 bg-stone-950/90 border-t border-stone-800 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu consulta sobre el salón, la JAC o el barrio..."
            className="flex-1 px-4 py-3 rounded-2xl bg-stone-900 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500/60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition-all disabled:opacity-50 shadow-md shadow-amber-500/20"
          >
            <span>Enviar</span>
            <ModernIcon icon={Send} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
          </button>
        </form>

      </div>
    </div>,
    document.body
  );
};
