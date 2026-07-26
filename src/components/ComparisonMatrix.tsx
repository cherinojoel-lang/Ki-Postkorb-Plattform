import React from 'react';
import {
  FileText,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Scale,
  Zap,
  Building2,
  Clock,
  ShieldCheck,
  Code2
} from 'lucide-react';

export const ComparisonMatrix: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-blue-400 mb-1">
              <FileText className="w-4 h-4" />
              <span>Strategische Entscheidungs-Matrix</span>
            </div>
            <h2 className="text-xl font-bold">Gegenüberstellung & Korrektur alter Fehlannahmen</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Gegenüberstellung der Marktsegmente, Integrationspfade und Automatisierungsmodelle zur Rechtfertigung des radikal irdischen Go-to-Market Ansatzes.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Table 1: Makler vs Kanzleien */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center space-x-2">
          <Building2 className="w-5 h-5 text-blue-600" />
          <span>Zielmarkt-Vergleich: Versicherungsmakler (Phase 1) vs. Steuerkanzleien (Phase 4)</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300 uppercase font-bold text-[10px]">
              <tr>
                <th className="p-3">Kriterium</th>
                <th className="p-3 text-blue-600 dark:text-blue-400">Versicherungsmakler (Fokus Phase 1-3)</th>
                <th className="p-3 text-purple-600 dark:text-purple-400">Steuerkanzlei (Fokus Phase 4)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-900 dark:text-white">Marktgröße (DE)</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">~45.000 registrierte Makler</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">~90.000 Steuerberater / Kanzleien</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-900 dark:text-white">ARPU (Monatlich)</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">79 € – 99 € (Solo) / 149 € – 199 € (Team)</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">149 € – 299 € Basis + Arbeitsplatz-Staffel</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-900 dark:text-white">Technologische Barriere</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">BiPRO-Fragmentierung (gelöst via zeitsprung Aggregator)</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">Monopolistische DATEV-Schnittstellen & Sandbox Zertifizierung</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-900 dark:text-white">Regulatorische Barriere</td>
                <td className="p-3 text-emerald-600 dark:text-emerald-400 font-medium">DSGVO (Standard Datenschutz)</td>
                <td className="p-3 text-amber-600 dark:text-amber-400 font-medium">DSGVO + § 203 StGB Berufsgeheimnis (§ 62a StBerG)</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-900 dark:text-white">Multiplikatoren im Vertrieb</td>
                <td className="p-3 text-blue-600 dark:text-blue-400 font-medium">VEMA eG, Fonds Finanz, blau direkt</td>
                <td className="p-3 text-purple-600 dark:text-purple-400 font-medium">ETL-Gruppe, HSP Steuer, DATEV-Marktplatz</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparison Table 2: Aggregators vs Direct Integration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-2 text-xs font-bold text-red-600 mb-2">
            <XCircle className="w-4 h-4" />
            <span>Alte Idee: Proprietäre BiPRO-Eigenentwicklung</span>
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">
            Warum Direktanbindung für 3 Entwickler der Todesstoß wäre:
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            <li className="flex items-start space-x-2">
              <span className="text-red-500 font-bold">•</span>
              <span>150–200 Entwicklerstunden pro Monat rein für Schnittstellenpflege bei 200+ Versicherern.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-red-500 font-bold">•</span>
              <span>Jeder Versicherer nutzt abweichende SOAP-Dialekte und eigene Zertifikate.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-red-500 font-bold">•</span>
              <span>Time-to-Market verzögert sich um 9 bis 12 Monate.</span>
            </li>
          </ul>
        </div>

        <div className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-2">
            <CheckCircle className="w-4 h-4" />
            <span>Neuer Ansatz: Nutzung von API-Aggregatoren (zeitsprung)</span>
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">
            Warum Aggregatoren den Neustart absichern:
          </h4>
          <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>Ein einziger REST-API Konnektor liefert konsolidiert Dokumente aller 200+ Gesellschaften.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>Variable Kosten von ca. 0,10 € pro Dokument werden vom SaaS-Abo leicht abgedeckt.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>Entwicklungszeit schrumpft von 12 Monaten auf wenige Wochen.</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};
