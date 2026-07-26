import React, { useState } from 'react';
import { COMPLIANCE_RULES } from '../data/strategyData';
import {
  Scale,
  ShieldCheck,
  Lock,
  FileCheck2,
  AlertTriangle,
  Server,
  Key,
  CheckCircle2,
  Copy,
  Check,
  Building2,
  Download
} from 'lucide-react';

export const ComplianceGuide: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [selectedKanzleiName, setSelectedKanzleiName] = useState('Muster-Steuerkanlei Dr. Weber');

  const generatedContractText = `VEREINBARUNG ZUR EINBINDUNG ALS SONSTIGE MITWIRKENDE PERSON
gemäß § 62a StBerG i.V.m. § 203 StGB & Art. 28 DSGVO

Zwischen:
1. Kanzlei: ${selectedKanzleiName} ("Berufsgeheimnisträger")
2. Dienstleister: KI-Postkorb Plattform GmbH i.Gr. ("Auftragsverarbeiter")

§ 1 Gegenstand der Vereinbarung
Der Dienstleister stellt eine intelligente Software-as-a-Service Plattform zur automatisierten Erfassung, Vor-Klassifizierung und Entwurfsgenerierung für den Posteingang der Kanzlei bereit.

§ 2 Verschwiegenheitspflicht nach § 203 Abs. 3 StGB
1. Der Dienstleister verpflichtet sich zur uneingeschränkten Verschwiegenheit über alle fremden Geheimnisse des Berufsgeheimnisträgers und dessen Mandanten, die ihm im Rahmen seiner Tätigkeit zur Kenntnis gelangen.
2. Der Dienstleister stellt sicher, dass sämtliche Mitarbeiter und Subunternehmer formell gemäß § 203 StGB zur Verschwiegenheit belehrt und verpflichtet wurden.

§ 3 Technische Schutzmaßnahmen & AWS Zero Data Retention
1. Die Verarbeitung aller Inferenz-Daten erfolgt ausschließlich auf Servern in der Europäischen Union (Region: AWS Frankfurt, eu-central-1).
2. Es wird vertraglich und technisch garantiert, dass keine Kundendaten zur Modellüberwachung oder zum Training generativer KI-Modelle durch den Cloud-Anbieter persistiert werden (Zero Data Retention Mode).
3. Sämtliche Übertragungen erfolgen Ende-zu-Ende verschlüsselt (TLS 1.3 / AES-256).

§ 4 Form
Diese Vereinbarung bedarf der Textform gemäß § 62a Abs. 1 StBerG.

Datum: _______________________      Unterschrift Kanzlei: _______________________`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContractText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-400 mb-1">
              <Scale className="w-4 h-4" />
              <span>Regulatorische Härtung & Datenschutz</span>
            </div>
            <h2 className="text-xl font-bold">Compliance-Architektur: § 203 StGB & AWS Zero Data Retention</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Compliance ist bei der KI-Postkorb Plattform kein nachträgliches Beiwerk, sondern das zentrale, verkaufsfördernde Differenzierungsmerkmal gegenüber generischen KI-Lösungen.
            </p>
          </div>
          <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-right">
            <span className="text-xs text-slate-400 block">Server-Standort:</span>
            <span className="text-lg font-bold text-emerald-400">AWS Frankfurt (eu-central-1)</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Zero Data Retention Mode = NONE</span>
          </div>
        </div>
      </div>

      {/* Compliance Rule Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {COMPLIANCE_RULES.map((rule) => (
          <div
            key={rule.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{rule.title}</h3>
              </div>
              <span className="text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
                {rule.paragraph}
              </span>
            </div>

            <div className="text-xs space-y-2">
              <div>
                <span className="text-slate-400 font-semibold block text-[10px]">Rechtliche Anforderung:</span>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                  {rule.requirement}
                </p>
              </div>

              <div>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold block text-[10px]">Technische Umsetzung:</span>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed bg-emerald-50/50 dark:bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-200 dark:border-emerald-900/40">
                  {rule.technicalImplementation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contract Generator according to § 62a StBerG */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              Vertrags-Generator für Kanzleikunden
            </span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              § 62a StBerG / § 203 StGB Textform-Vereinbarung
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={selectedKanzleiName}
              onChange={(e) => setSelectedKanzleiName(e.target.value)}
              placeholder="Kanzleiname eingeben..."
              className="text-xs p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
            />
            <button
              onClick={copyToClipboard}
              className="px-3 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold flex items-center space-x-1 shadow"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Kopiert!' : 'Kopieren'}</span>
            </button>
          </div>
        </div>

        <div className="bg-slate-950 text-slate-300 font-mono text-xs p-4 rounded-xl border border-slate-800 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
          {generatedContractText}
        </div>
      </div>
    </div>
  );
};
