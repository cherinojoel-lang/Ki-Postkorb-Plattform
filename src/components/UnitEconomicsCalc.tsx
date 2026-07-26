import React, { useState } from 'react';
import { MULTIPLIER_NETWORKS } from '../data/strategyData';
import {
  Calculator,
  TrendingUp,
  Users,
  DollarSign,
  PieChart,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Sparkles,
  Award
} from 'lucide-react';

export const UnitEconomicsCalc: React.FC = () => {
  // Calculator State
  const [numBrokers, setNumBrokers] = useState<number>(25); // Number of broker offices
  const [arpu, setArpu] = useState<number>(160); // Monthly subscription per office
  const [docsPerMonthPerBroker, setDocsPerMonthPerBroker] = useState<number>(300); // Documents processed/mo
  const [setupFee, setSetupFee] = useState<number>(299); // One-time onboarding setup fee
  const [churnRate, setChurnRate] = useState<number>(0.025); // 2.5% monthly churn

  // Cost calculations
  const zeitsprungCostPerDoc = 0.10; // €0.10 per document via zeitsprung
  const llmCostPerDoc = 0.03; // €0.03 per document via AWS Bedrock Claude

  const totalMonthlyDocs = numBrokers * docsPerMonthPerBroker;
  const grossMrr = numBrokers * arpu;
  const grossArr = grossMrr * 12;

  const monthlyZeitsprungCost = totalMonthlyDocs * zeitsprungCostPerDoc;
  const monthlyLlmCost = totalMonthlyDocs * llmCostPerDoc;
  const monthlyServerCost = 150; // Fly.io / Postgres / Redis base

  const totalMonthlyCost = monthlyZeitsprungCost + monthlyLlmCost + monthlyServerCost;
  const netMrr = grossMrr - totalMonthlyCost;
  const grossMargin = grossMrr > 0 ? ((grossMrr - (monthlyZeitsprungCost + monthlyLlmCost)) / grossMrr) * 100 : 80;

  // LTV & CAC Calculation
  // LTV = (ARPU * Gross Margin) / Churn Rate
  const ltv = Math.round((arpu * (grossMargin / 100)) / churnRate);
  const targetCac = 300; // Multiplikator target CAC

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400 mb-1">
              <Calculator className="w-4 h-4" />
              <span>Finanzmodell & Skalierungslogistik</span>
            </div>
            <h2 className="text-xl font-bold">SaaS Unit Economics & Multiplikator-Hebelfunktion</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Direktvertrieb verursacht unrentable Akquisitionskosten (&gt;1.000 € CAC). Multiplikatoren wie VEMA eG und Fonds Finanz hebeln die Reichweite bei drastisch gesunkenem CAC (&lt;300 €).
            </p>
          </div>

          <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-right">
            <span className="text-xs text-slate-400 block">Durchschnittlicher LTV:</span>
            <span className="text-xl font-bold text-emerald-400">{ltv.toLocaleString('de-DE')} €</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">bei {churnRate * 100}% Churn Rate</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive Financial Simulator & Multiplier Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Interactive Calculator Sliders (6 Cols) */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
              <span>SaaS Erlös- & Kostenrechner</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </h3>

            <div className="space-y-4 text-xs">
              {/* Slider 1: Number of Maklerbüros */}
              <div>
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>Anzahl Maklerbüros (Kunden):</span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">{numBrokers} Büros</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={numBrokers}
                  onChange={(e) => setNumBrokers(parseInt(e.target.value))}
                  className="w-full accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                  <span>5 (Pilot)</span>
                  <span>50 (Phase 3)</span>
                  <span>200 (Scale)</span>
                </div>
              </div>

              {/* Slider 2: ARPU */}
              <div>
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>Monatlicher Abo-Preis pro Büro (ARPU):</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">{arpu} € / Mon.</span>
                </div>
                <input
                  type="range"
                  min="79"
                  max="299"
                  step="10"
                  value={arpu}
                  onChange={(e) => setArpu(parseInt(e.target.value))}
                  className="w-full accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                  <span>79 € (Solo Makler)</span>
                  <span>160 € (Standard Team)</span>
                  <span>299 € (Kanzlei)</span>
                </div>
              </div>

              {/* Slider 3: Documents / Month / Broker */}
              <div>
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>Dokumente pro Büro / Monat:</span>
                  <span className="text-amber-600 dark:text-amber-400 font-bold">{docsPerMonthPerBroker} Docs</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="50"
                  value={docsPerMonthPerBroker}
                  onChange={(e) => setDocsPerMonthPerBroker(parseInt(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>

              {/* Slider 4: One-Time Setup Fee */}
              <div>
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>Einmalige Onboarding Setup-Gebühr:</span>
                  <span className="text-purple-600 dark:text-purple-400 font-bold">{setupFee} € / Onboarding</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="500"
                  step="50"
                  value={setupFee}
                  onChange={(e) => setSetupFee(parseInt(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>
            </div>

            {/* Results Output Metrics Card */}
            <div className="mt-6 p-4 rounded-xl bg-slate-900 text-white space-y-3">
              <div className="grid grid-cols-2 gap-3 text-xs border-b border-slate-800 pb-3">
                <div>
                  <span className="text-slate-400 block text-[10px]">Monatlicher Umsatz (MRR):</span>
                  <span className="text-xl font-extrabold text-blue-400">{grossMrr.toLocaleString('de-DE')} €</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Jährlicher Laufumsatz (ARR):</span>
                  <span className="text-xl font-extrabold text-emerald-400">{grossArr.toLocaleString('de-DE')} €</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-300 pt-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">• zeitsprung API (0,10 € / Doc):</span>
                  <span className="font-mono text-red-400">-{monthlyZeitsprungCost.toFixed(0)} € / Mon.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">• AWS Bedrock LLM (0,03 € / Doc):</span>
                  <span className="font-mono text-red-400">-{monthlyLlmCost.toFixed(0)} € / Mon.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">• Server & DB Base (Fly.io/Postgres):</span>
                  <span className="font-mono text-red-400">-{monthlyServerCost} € / Mon.</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-800 font-bold text-white text-sm">
                  <span>Netto Deckungsbeitrag (Deckungsbeitrag I):</span>
                  <span className="text-emerald-400">{netMrr.toLocaleString('de-DE')} € / Mon.</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Bruttomarge:</span>
                  <span className="font-bold text-amber-400">{grossMargin.toFixed(1)}%</span>
                </div>
              </div>

              <div className="p-2.5 bg-blue-950/60 rounded-lg border border-blue-800/60 text-[11px] text-blue-300 flex items-center justify-between">
                <span>Einmaliger Cash-Zufluss (Setup-Gebühren):</span>
                <span className="font-bold text-white">{(numBrokers * setupFee).toLocaleString('de-DE')} €</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Multipliers Network Table (6 Cols) */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Die Multiplikator-Strategie
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  Ziel-Netzwerke für Rahmenverträge
                </h3>
              </div>
              <Building2 className="w-5 h-5 text-amber-500" />
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              Ein einziges Partner-Listung im VEMA-Partnermarktplatz oder der Wechsel zu einer zentralen Pool-Postbox bringt Hunderte Maklerbüros ohne teure Kaltakquise-Kosten.
            </p>

            <div className="space-y-3">
              {MULTIPLIER_NETWORKS.map((net, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-amber-500/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white text-xs">{net.name}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                      {net.category}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] mb-2">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Reichweite:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{net.partners}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Umsatz (2024):</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{net.revenue}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800/80">
                    {net.strategicValue}
                  </p>

                  <div className="mt-2 text-[10px] text-blue-600 dark:text-blue-400 font-medium text-right">
                    Fokus: {net.focusPhase}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Survival Strategy Box */}
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 p-5 rounded-2xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-2 flex items-center space-x-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Finanzielle Überlebensstrategie (Bootstrapping Runway)</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                <span><strong className="text-slate-900 dark:text-white">Null-Euro Gründergehalt in Monaten 1-6:</strong> Finanzierung aus Ersparnissen oder punktuellem Consulting (1 Tag/Woche).</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                <span><strong className="text-slate-900 dark:text-white">Serverkosten unter 150 €/Monat:</strong> Nutzt Fly.io PaaS & On-Demand AWS Bedrock statt teurer Enterprise-Mindestabnahmen.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                <span><strong className="text-slate-900 dark:text-white">Setup-Gebühr finanziert LLM-Variablen:</strong> 299 € Onboarding-Fee deckt Onboarding-Aufwand und schafft Puffer.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};
