import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Villa, Language, Currency } from '../types';
import { ModernIcon } from './ModernIcon';
import { Sparkles, X, Check, ArrowRight, RotateCcw, Landmark } from 'lucide-react';
import { formatPrice } from '../data/villasData';

interface VillaFinderQuizProps {
  isOpen: boolean;
  onClose: () => void;
  villas: Villa[];
  language: Language;
  currency: Currency;
  onSelectVilla: (villa: Villa) => void;
}

export const VillaFinderQuiz: React.FC<VillaFinderQuizProps> = ({
  isOpen,
  onClose,
  villas,
  language,
  currency,
  onSelectVilla
}) => {
  if (!isOpen) return null;

  const isEs = language === 'ES';

  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<'vacation' | 'residence' | 'investment'>('vacation');
  const [beds, setBeds] = useState<number>(4);
  const [view, setView] = useState<string>('Alhambra Valley');
  const [matchedVillas, setMatchedVillas] = useState<Villa[]>([]);

  const calculateMatches = () => {
    // Score each villa based on user choices
    const scored = villas.map((v) => {
      let score = 0;
      if (v.bedrooms >= beds) score += 3;
      if (v.viewType === view) score += 5;
      if (goal === 'investment' && v.estimatedRentalYieldPercent >= 8.5) score += 4;
      if (goal === 'residence' && v.builtSqM >= 400) score += 3;
      return { villa: v, score };
    });

    scored.sort((a, b) => b.score - a.score);
    setMatchedVillas(scored.slice(0, 2).map((s) => s.villa));
    setStep(4); // Results step
  };

  const handleReset = () => {
    setStep(1);
    setGoal('vacation');
    setBeds(4);
    setView('Alhambra Valley');
    setMatchedVillas([]);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-stone-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
        >
          <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"   />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1">
          <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-4 h-4"   />
          <span>{isEs ? 'Buscador Personalizado' : 'Interactive Villa Matcher'}</span>
        </div>
        <h3 className="font-serif text-2xl font-bold text-stone-100">
          {isEs ? 'Encuentra tu Residencia Ideal' : 'Match Your Lifestyle Estate'}
        </h3>
        <p className="text-stone-400 text-xs mt-1">
          {isEs ? 'Responde 3 preguntas breves para recibir una sugerencia a medida.' : 'Answer 3 quick preferences to reveal your top architectural match.'}
        </p>

        {/* Step Progress Bar */}
        {step < 4 && (
          <div className="w-full bg-stone-950 h-1.5 rounded-full my-6 overflow-hidden border border-stone-800">
            <div
              className="bg-amber-500 h-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        {/* STEP 1: Goal */}
        {step === 1 && (
          <div className="space-y-4 my-6">
            <h4 className="font-serif font-bold text-lg text-stone-200">
              1. {isEs ? '¿Cuál es el propósito principal de tu propiedad?' : 'What is the primary purpose of your property?'}
            </h4>
            <div className="space-y-2">
              {[
                { id: 'vacation', label: isEs ? 'Residencia de Vacaciones y Descanso' : 'Luxury Vacation Residence' },
                { id: 'residence', label: isEs ? 'Vivienda Principal Permanente' : 'Primary Permanent Family Home' },
                { id: 'investment', label: isEs ? 'Inversión de Alta Rentabilidad' : 'High-Yield Investment & Rental' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setGoal(opt.id as any)}
                  className={`w-full p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    goal === opt.id
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                      : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full py-3 mt-4 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm flex items-center justify-center gap-2 hover:bg-amber-400 transition-colors"
            >
              <span>{isEs ? 'Siguiente Pregunta' : 'Next Step'}</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"   />
            </button>
          </div>
        )}

        {/* STEP 2: Bedrooms */}
        {step === 2 && (
          <div className="space-y-4 my-6">
            <h4 className="font-serif font-bold text-lg text-stone-200">
              2. {isEs ? '¿Cuántos dormitorios necesitas?' : 'How many bedrooms do you require?'}
            </h4>
            <div className="grid grid-cols-3 gap-3">
              {[3, 4, 5].map((b) => (
                <button
                  key={b}
                  onClick={() => setBeds(b)}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    beds === b
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-bold'
                      : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                  }`}
                >
                  <span className="text-2xl font-serif block">{b}</span>
                  <span className="text-xs text-stone-400">{isEs ? 'Dormitorios' : 'Bedrooms'}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 py-3 rounded-xl bg-stone-800 text-stone-300 font-medium text-xs"
              >
                {isEs ? 'Atrás' : 'Back'}
              </button>
              <button
                onClick={() => setStep(3)}
                className="w-2/3 py-3 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm flex items-center justify-center gap-2 hover:bg-amber-400 transition-colors"
              >
                <span>{isEs ? 'Siguiente' : 'Next Step'}</span>
                <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"   />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: View */}
        {step === 3 && (
          <div className="space-y-4 my-6">
            <h4 className="font-serif font-bold text-lg text-stone-200">
              3. {isEs ? '¿Qué panorámica prefieres contemplar desde tu terraza?' : 'Which signature view do you prefer from your terrace?'}
            </h4>
            <div className="space-y-2">
              {[
                'Alhambra Valley',
                'Sierra Nevada',
                'Olive Gardens',
                'Panoramic Sunset'
              ].map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`w-full p-3.5 rounded-xl border text-left text-xs font-medium transition-all ${
                    view === v
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                      : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={() => setStep(2)}
                className="w-1/3 py-3 rounded-xl bg-stone-800 text-stone-300 font-medium text-xs"
              >
                {isEs ? 'Atrás' : 'Back'}
              </button>
              <button
                onClick={calculateMatches}
                className="w-2/3 py-3 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm flex items-center justify-center gap-2 hover:bg-amber-400 transition-colors"
              >
                <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-4 h-4"   />
                <span>{isEs ? 'Ver Coincidencias' : 'Reveal Matches'}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Results */}
        {step === 4 && (
          <div className="space-y-4 my-6">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs">
              {isEs ? '¡Coincidencias encontradas! Basándonos en tus preferencias:' : 'Matches revealed! Based on your lifestyle preferences:'}
            </div>

            <div className="space-y-3">
              {matchedVillas.map((v) => (
                <div
                  key={v.id}
                  className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={v.heroImage}
                      alt={v.name}
                      className="w-16 h-16 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h5 className="font-serif font-bold text-stone-100 text-base">{v.name}</h5>
                      <p className="text-stone-400 text-xs">{v.bedrooms} {isEs ? 'dorms' : 'beds'} • {v.viewType}</p>
                      <span className="text-amber-400 font-mono text-xs font-bold block mt-1">
                        {formatPrice(v.priceEUR, currency)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      onSelectVilla(v);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 text-xs font-semibold border border-stone-700 transition-colors flex-shrink-0"
                  >
                    {isEs ? 'Ver Villa' : 'Inspect'}
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={handleReset}
              className="w-full py-2.5 rounded-xl bg-stone-800 text-stone-400 text-xs flex items-center justify-center gap-2 hover:bg-stone-700 transition-colors"
            >
              <ModernIcon icon={RotateCcw} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
              <span>{isEs ? 'Reiniciar Test' : 'Reset Personalizer'}</span>
            </button>
          </div>
        )}

      </div>
    </div>,
    document.body
  );
};
