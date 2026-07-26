import React from 'react';
import { FounderRole } from '../types';
import { FOUNDER_ROLES } from '../data/strategyData';
import {
  Sparkles,
  Zap,
  Shield,
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Users,
  Target,
  Briefcase,
  Code2,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

interface ExecutiveOverviewProps {
  activeRole: FounderRole;
  onSelectRole: (role: FounderRole) => void;
  onNavigateTab: (tab: string) => void;
}

export const ExecutiveOverview: React.FC<ExecutiveOverviewProps> = ({
  activeRole,
  onSelectRole,
  onNavigateTab
}) => {
  return (
    <div className="space-y-6 font-sans">
      {/* Hero Banner / Executive Briefing */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-7 text-white shadow-md relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-slate-800 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Executive Governance Briefing</span>
          </span>
          <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Status: Phase 1 (Pilotierung)</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2 uppercase">
          Klarer Fokus. Keine Ablenkung. Maximale Time-to-Value.
        </h2>

        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-4xl mb-6">
          Die universelle "Plattform-Thesis" für alle Dokumentenberufe wird in den ersten 90 Tagen radikal fokussiert:
          <strong className="text-white font-semibold"> 100% Versicherungsmakler (Vertikal 1)</strong>. 
          Keine proprietären BiPRO-Eigenentwicklungen, sondern kompromissloser Einsatz etablierter API-Aggregatoren (zeitsprung). 
          Ein eisernes <strong className="text-emerald-400 font-semibold">Human-in-the-Loop Modell</strong> sichert Haftung und Rechtssicherheit ab. 
          Steuerkanzleien folgen erst nach Härtung der AWS Zero Data Retention (§ 203 StGB) Architektur.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-950 p-4 rounded border border-slate-800">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fokus Phase 1</div>
            <div className="text-lg font-bold text-blue-400 mt-1 uppercase tracking-tight">Versicherungsmakler</div>
            <p className="text-[11px] text-slate-400 mt-1">Niedrigste regulatorische Hürde & hoher Leidensdruck im Backoffice.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded border border-slate-800">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Time-to-Value</div>
            <div className="text-lg font-bold text-emerald-400 mt-1 uppercase tracking-tight">&lt; 2 - 4 Stunden</div>
            <p className="text-[11px] text-slate-400 mt-1">Schnelles Onboarding statt monatelanger IT-Installationsprojekte.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded border border-slate-800">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Vertriebshebel</div>
            <div className="text-lg font-bold text-orange-400 mt-1 uppercase tracking-tight">Multiplikatoren</div>
            <p className="text-[11px] text-slate-400 mt-1">VEMA eG (4.700+ Büros) & Fonds Finanz (31.000 Partner) statt Kaltakquise.</p>
          </div>
        </div>
      </div>

      {/* 4 Core Strategic Pillars */}
      <div>
        <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3 border-l-2 border-emerald-500 pl-2">
          Strategische Säulen (90-Tage Umsetzungsfokus)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs">01</span>
              <h3 className="font-bold text-xs uppercase tracking-tight text-slate-900">API-Aggregatoren</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Vermeidet 150-200 Entwicklerstunden/Monat für 200+ Versicherer-APIs. Nutzung von <strong className="text-slate-800">zeitsprung / Mr. Money</strong> spart Monate Entwicklungszeit.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xs">02</span>
              <h3 className="font-bold text-xs uppercase tracking-tight text-slate-900">Human-in-the-Loop</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Keine gefährliche Voll-Dunkelverarbeitung. Die KI schlägt Klassifizierung & Antworten vor, der Sachbearbeiter gibt mit 1 Klick frei (Zeitersparnis: 2,5 Std/Tag).
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-xs">03</span>
              <h3 className="font-bold text-xs uppercase tracking-tight text-slate-900">Pool-Vertrieb</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Kaltakquise verfehlt CAC-Ziele (&gt;1.000 €). Fokus liegt auf Pilot-Case-Studies und Rahmenverträgen mit Maklerpools (VEMA, Fonds Finanz, blau direkt).
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-xs">04</span>
              <h3 className="font-bold text-xs uppercase tracking-tight text-slate-900">AWS ZDR & § 203 StGB</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Zero Data Retention in AWS Frankfurt (eu-central-1) schützt Berufsgeheimnis (§ 203 StGB) & bereitet den späteren Kanzlei-Eintritt (Phase 4) vor.
            </p>
          </div>
        </div>
      </div>

      {/* Immediate 7-Day Priorities per Role */}
      <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wider border-l-2 border-emerald-500 pl-2">
              Team Governance & 7-Tage-Prioritäten
            </h2>
          </div>
          <button
            onClick={() => onNavigateTab('kanban')}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-sm"
          >
            <span>Zum Team Kanban Board</span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FOUNDER_ROLES.map((role) => {
            let roleBadge = "bg-blue-100 text-blue-800";
            let roleTitle = "Joel Cherino (DEV & AI Tech)";
            let desc = "FastAPI, pgvector, AWS Bedrock. Fokus: 96,4% F1-Accuracy Klassifizierung & Ingestion Engine.";
            if (role.id === 'admin') {
              roleBadge = "bg-emerald-100 text-emerald-800";
              roleTitle = "Luca Tecce (IT-Admin & Compliance)";
              desc = "Compliance Härtung, AWS Zero Data Retention (§ 203 StGB), Append-Only Audit Log.";
            }
            if (role.id === 'sales') {
              roleBadge = "bg-orange-100 text-orange-800";
              roleTitle = "Fabrice Hötzel (Vertrieb & Product)";
              desc = "M365 Tenant, Revolut Pocket, Maklerpools (VEMA, Fonds Finanz) & Pilot-Onboarding.";
            }

            return (
              <div
                key={role.id}
                className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${roleBadge}`}>
                      {role.id === 'developer' ? 'DEV' : role.id === 'admin' ? 'IT / OPS' : 'SALES'}
                    </span>
                    <button
                      onClick={() => onSelectRole(role.id)}
                      className="text-[10px] text-slate-500 hover:text-slate-900 underline font-bold uppercase"
                    >
                      Cockpit
                    </button>
                  </div>

                  <h3 className="font-bold text-xs text-slate-900 mb-1">{roleTitle}</h3>
                  <p className="text-[11px] text-slate-600 leading-relaxed mb-3">
                    {desc}
                  </p>

                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    7-Tage Fokus:
                  </h4>
                  <ul className="space-y-1.5">
                    {role.topPriority7Days.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => onNavigateTab('pipeline')}
          className="bg-slate-900 p-5 rounded-lg border-b-4 border-blue-500 text-white cursor-pointer hover:bg-slate-850 transition-all group shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">Pipeline Demo</span>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="font-bold text-sm text-white mb-1 uppercase tracking-tight">Interactive Pipeline Simulator</h3>
          <p className="text-xs text-slate-300">
            6-stufige KI-Verarbeitung mit echten Versicherungsdokumenten & Human-in-the-Loop Freigabe.
          </p>
        </div>

        <div 
          onClick={() => onNavigateTab('roadmap')}
          className="bg-slate-900 p-5 rounded-lg border-b-4 border-emerald-500 text-white cursor-pointer hover:bg-slate-850 transition-all group shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Roadmap & Gates</span>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="font-bold text-sm text-white mb-1 uppercase tracking-tight">90-Tage Fahrplan & Kval-Gates</h3>
          <p className="text-xs text-slate-300">
            Hartherzige Kriterien für Gate Beta (Macro-F1 &gt; 90%) und Gate Pilot (3.000 € MRR Target).
          </p>
        </div>

        <div 
          onClick={() => onNavigateTab('economics')}
          className="bg-slate-900 p-5 rounded-lg border-b-4 border-orange-500 text-white cursor-pointer hover:bg-slate-850 transition-all group shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400">Economics</span>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="font-bold text-sm text-white mb-1 uppercase tracking-tight">Unit Economics & Runway</h3>
          <p className="text-xs text-slate-300">
            Berechne MRR, LTV (€4.200+), zeitsprung Kosten (0,10 €/Doc) & Reichweite über VEMA/Fonds Finanz.
          </p>
        </div>
      </div>
    </div>
  );
};
