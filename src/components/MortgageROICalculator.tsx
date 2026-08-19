import React, { useState } from 'react';
import { Currency, Language } from '../types';
import { formatPrice } from '../data/villasData';
import { ModernIcon } from './ModernIcon';
import { Calculator, DollarSign, TrendingUp, ShieldCheck, Percent, PieChart } from 'lucide-react';

interface MortgageROICalculatorProps {
  language: Language;
  currency: Currency;
}

export const MortgageROICalculator: React.FC<MortgageROICalculatorProps> = ({
  language,
  currency
}) => {
  const isEs = language === 'ES';

  const [propertyValueEUR, setPropertyValueEUR] = useState<number>(2400000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(30);
  const [interestRate, setInterestRate] = useState<number>(3.2);
  const [loanYears, setLoanYears] = useState<number>(25);
  const [estMonthlyRentEUR, setEstMonthlyRentEUR] = useState<number>(14000);

  // Calculations
  const downPaymentEUR = (propertyValueEUR * downPaymentPercent) / 100;
  const loanAmountEUR = propertyValueEUR - downPaymentEUR;

  const monthlyInterestRate = interestRate / 100 / 12;
  const totalMonths = loanYears * 12;

  const monthlyMortgageEUR = monthlyInterestRate > 0
    ? (loanAmountEUR * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths)) /
      (Math.pow(1 + monthlyInterestRate, totalMonths) - 1)
    : loanAmountEUR / totalMonths;

  const netMonthlyIncomeEUR = estMonthlyRentEUR - monthlyMortgageEUR;
  const annualGrossYieldPercent = ((estMonthlyRentEUR * 12) / propertyValueEUR) * 100;

  return (
    <section id="calculator" className="py-16 bg-stone-950 text-stone-100 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-stone-800">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
          <ModernIcon icon={Calculator} size="sm" withBackground={false} className="w-4 h-4"   />
          <span>{isEs ? 'Simulador Financiero' : 'ROI & Mortgage Calculator'}</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-stone-100">
          {isEs ? 'Calculadora de Inversión & Rentabilidad' : 'Investment & Yield Modeling'}
        </h2>
        <p className="text-stone-300 text-sm sm:text-base font-light">
          {isEs
            ? 'Proyecta la cuota hipotecaria mensual, el rendimiento por alquiler de lujo y el flujo de caja neto.'
            : 'Estimate monthly mortgage payments, luxury short-term rental yields, and long-term net cashflow.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Inputs (7 Cols) */}
        <div className="lg:col-span-7 bg-stone-900 p-6 sm:p-8 rounded-3xl border border-stone-800 shadow-xl space-y-6">
          
          {/* Property Value Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-medium">
              <label className="text-stone-300">{isEs ? 'Valor de la Villa' : 'Villa Investment Value'}</label>
              <span className="font-serif font-bold text-amber-400 text-lg">
                {formatPrice(propertyValueEUR, currency)}
              </span>
            </div>
            <input
              type="range"
              min={1500000}
              max={5000000}
              step={50000}
              value={propertyValueEUR}
              onChange={(e) => setPropertyValueEUR(Number(e.target.value))}
              className="w-full accent-amber-500 bg-stone-950 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Down Payment Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-medium">
              <label className="text-stone-300">{isEs ? 'Entrada Inicial' : 'Down Payment'} ({downPaymentPercent}%)</label>
              <span className="font-mono text-stone-200">
                {formatPrice(downPaymentEUR, currency)}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-amber-500 bg-stone-950 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Interest & Loan Term Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase text-stone-400">{isEs ? 'Tipo de Interés Anual' : 'Annual Interest Rate (%)'}</label>
              <input
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-2.5 text-stone-100 font-mono text-sm focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase text-stone-400">{isEs ? 'Plazo de Hipoteca (Años)' : 'Loan Term (Years)'}</label>
              <select
                value={loanYears}
                onChange={(e) => setLoanYears(Number(e.target.value))}
                className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
              >
                <option value={15}>15 {isEs ? 'Años' : 'Years'}</option>
                <option value={20}>20 {isEs ? 'Años' : 'Years'}</option>
                <option value={25}>25 {isEs ? 'Años' : 'Years'}</option>
                <option value={30}>30 {isEs ? 'Años' : 'Years'}</option>
              </select>
            </div>
          </div>

          {/* Estimated Monthly Rental Income */}
          <div className="space-y-2 pt-2 border-t border-stone-800">
            <div className="flex justify-between items-center text-sm font-medium">
              <label className="text-stone-300">{isEs ? 'Ingreso Estimado de Alquiler / Mes' : 'Est. Monthly Rental Revenue'}</label>
              <span className="font-mono text-amber-300 font-bold">
                {formatPrice(estMonthlyRentEUR, currency)}
              </span>
            </div>
            <input
              type="range"
              min={5000}
              max={30000}
              step={500}
              value={estMonthlyRentEUR}
              onChange={(e) => setEstMonthlyRentEUR(Number(e.target.value))}
              className="w-full accent-amber-500 bg-stone-950 h-2 rounded-lg cursor-pointer"
            />
          </div>

        </div>

        {/* Right Output Dashboard (5 Cols) */}
        <div className="lg:col-span-5 bg-stone-900 p-6 sm:p-8 rounded-3xl border border-amber-500/30 shadow-2xl space-y-6">
          <div className="border-b border-stone-800 pb-4">
            <span className="text-amber-400 text-xs font-mono uppercase tracking-wider block">
              {isEs ? 'Resumen de Proyección' : 'Yield & Mortgage Summary'}
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-100 mt-1">
              {isEs ? 'Balance Financiero' : 'Financial Projection'}
            </h3>
          </div>

          {/* Monthly Mortgage Box */}
          <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800">
            <span className="text-stone-500 text-[11px] font-mono uppercase block">{isEs ? 'Cuota Hipotecaria Estimada / Mes' : 'Est. Monthly Mortgage Payment'}</span>
            <span className="font-serif font-bold text-stone-100 text-2xl block mt-0.5">
              {formatPrice(monthlyMortgageEUR, currency)}
            </span>
            <span className="text-stone-400 text-[11px] block mt-1">
              {isEs ? `Financiando ${formatPrice(loanAmountEUR, currency)} a ${loanYears} años` : `Financing ${formatPrice(loanAmountEUR, currency)} over ${loanYears} yrs`}
            </span>
          </div>

          {/* Net Cashflow Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/40 to-stone-950 border border-emerald-500/30">
            <span className="text-emerald-400 text-[11px] font-mono uppercase block">{isEs ? 'Flujo de Caja Neto Estimado / Mes' : 'Estimated Net Monthly Cashflow'}</span>
            <span className="font-serif font-bold text-emerald-300 text-3xl block mt-0.5">
              {formatPrice(netMonthlyIncomeEUR, currency)}
            </span>
            <span className="text-emerald-400/80 text-[11px] block mt-1">
              {isEs ? `Rentabilidad Bruta Estimada: ${annualGrossYieldPercent.toFixed(1)}% anual` : `Est. Gross Rental Yield: ${annualGrossYieldPercent.toFixed(1)}% p.a.`}
            </span>
          </div>

          <p className="text-[11px] text-stone-500 leading-relaxed font-light">
            {isEs
              ? '*Las cifras mostradas son estimaciones orientativas. Los impuestos de compra en Andalucía (ITP/AJD) oscilan entre el 7% y el 10%.'
              : '*Calculations provided for illustrative purposes. Spanish regional transfer taxes (ITP/AJD) typically range between 7% and 10%.'}
          </p>

        </div>

      </div>

    </section>
  );
};
