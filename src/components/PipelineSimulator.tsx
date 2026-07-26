import React, { useState } from 'react';
import { SAMPLE_PIPELINE_DOCUMENTS } from '../data/strategyData';
import { PipelineDocument } from '../types';
import {
  FileCheck2,
  Cpu,
  Database,
  Clock,
  CheckCircle,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Bot,
  UserCheck,
  Send,
  Loader2,
  FileText,
  AlertTriangle,
  History
} from 'lucide-react';

export const PipelineSimulator: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<PipelineDocument>(SAMPLE_PIPELINE_DOCUMENTS[0]);
  const [customText, setCustomText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeStage, setActiveStage] = useState<number>(5); // 1 to 6
  const [approvalStatus, setApprovalStatus] = useState<string>('pending');
  const [auditLogEntries, setAuditLogEntries] = useState<Array<{ id: string; timestamp: string; action: string; hash: string }>>([
    {
      id: 'log-1',
      timestamp: new Date(Date.now() - 3600000).toLocaleTimeString('de-DE'),
      action: 'INGEST: BiPRO 430 Paket verarbeitet & entschlüsselt.',
      hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
    },
    {
      id: 'log-2',
      timestamp: new Date(Date.now() - 3500000).toLocaleTimeString('de-DE'),
      action: 'AI_EXTRACT: Claude Sonnet Extrahierung (Confidence: 0.96).',
      hash: 'f2ca1bb6c7e907d06dafe4687e579fce76b37e4e93b7605022da52e6ccc26fd2'
    },
    {
      id: 'log-3',
      timestamp: new Date(Date.now() - 3400000).toLocaleTimeString('de-DE'),
      action: 'MATCH: Kunden-Matching via pgvector Cosine Distance.',
      hash: '7d1a2938471c2bf4829928d22d2b5129853c829e12089304918f09d821038472'
    }
  ]);

  // Live Extraction Handler using Express /api/extract-doc endpoint
  const handleExtractCustomDoc = async () => {
    if (!customText.trim()) return;
    setIsProcessing(true);
    setActiveStage(1);

    try {
      const response = await fetch('/api/extract-doc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentText: customText })
      });
      const data = await response.json();

      setTimeout(() => setActiveStage(2), 500);
      setTimeout(() => setActiveStage(3), 1000);
      setTimeout(() => setActiveStage(4), 1500);
      setTimeout(() => {
        setActiveStage(5);
        setIsProcessing(false);

        const newDoc: PipelineDocument = {
          id: `custom-${Date.now()}`,
          title: data.extracted.topic || 'Eingegangenes Dokument',
          sender: 'E-Mail Eingangs-Postfach',
          docType: 'Generisches Dokument',
          receivedDate: 'Gerade eben',
          rawText: customText,
          extractedData: data.extracted,
          confidence: data.confidence || 0.94,
          matchedCustomer: data.matchedCustomer,
          suggestedAction: data.suggestedAction,
          status: 'review_needed',
          isFrist: true,
          manualProcessingMinutesSaved: data.manualProcessingMinutesSaved || 15
        };

        setSelectedDoc(newDoc);
        setApprovalStatus('pending');

        // Add to Audit Log
        setAuditLogEntries(prev => [
          {
            id: `log-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString('de-DE'),
            action: `AI_ANALYSIS: "${newDoc.title}" analysiert (Confidence ${newDoc.confidence}).`,
            hash: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
          },
          ...prev
        ]);
      }, 2000);
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  const handleApprove = () => {
    setApprovalStatus('approved');
    setActiveStage(6);
    setAuditLogEntries(prev => [
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString('de-DE'),
        action: `HUMAN_APPROVE: Sachbearbeiter hat den Entwurf für "${selectedDoc.title}" freigegeben. Export ins MVP ausgelöst.`,
        hash: 'a90184c7e2190823908409e12089304918f09d82103847290183012938471201'
      },
      ...prev
    ]);
  };

  const pipelineStages = [
    { number: 1, title: 'Eingang', sub: 'E-Mail / BiPRO / PDF', icon: FileText },
    { number: 2, title: 'KI-Analyse', sub: 'Claude (AWS Bedrock)', icon: Cpu },
    { number: 3, title: 'Bestandszuordnung', sub: 'pgvector Fuzzy Match', icon: Database },
    { number: 4, title: 'Fristerkennung', sub: 'Stichtag & Antwort', icon: Clock },
    { number: 5, title: 'Human-in-the-Loop', sub: 'Sachbearbeiter Sichtung', icon: UserCheck },
    { number: 6, title: 'MVP Export & Audit', sub: 'Append-Only Log', icon: CheckCircle },
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Header Info */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1">
              <Bot className="w-3.5 h-3.5" />
              <span>6-Stufige KI-Postkorb Pipeline</span>
            </div>
            <h2 className="text-xl font-bold uppercase tracking-tight">Dokumenten-Verarbeitungs Simulator</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Live-Demonstration: Unstrukturierte E-Mails und BiPRO-Lieferungen werden automatisch strukturiert, 
              dem Kundenstamm zugeordnet und dem Sachbearbeiter zur Freigabe vorgelegt.
            </p>
          </div>
          <div className="bg-slate-950 px-4 py-2.5 rounded border border-slate-800 text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Zeitersparnis</span>
            <span className="text-lg font-bold text-emerald-400 font-mono">2,5 Std. / Tag</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">pro 3-Personen Maklerbüro</span>
          </div>
        </div>

        {/* 6 Stage Visual Indicator */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-5 pt-5 border-t border-slate-800">
          {pipelineStages.map((stg) => {
            const Icon = stg.icon;
            const isActive = activeStage === stg.number;
            const isPassed = activeStage > stg.number;

            return (
              <div
                key={stg.number}
                onClick={() => setActiveStage(stg.number)}
                className={`p-2.5 rounded border text-center cursor-pointer transition-all uppercase ${
                  isActive
                    ? 'bg-slate-800 border-emerald-500 text-white ring-1 ring-emerald-500 shadow-sm'
                    : isPassed
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500 hover:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <span className="text-[10px] font-bold text-emerald-400">#0{stg.number}</span>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs font-bold truncate tracking-tight">{stg.title}</div>
                <div className="text-[9px] text-slate-400 truncate mt-0.5 font-normal">{stg.sub}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Selector & Live Human-in-the-Loop Cockpit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Sample Documents & Custom Input (4 Cols) */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 border-l-2 border-emerald-500 pl-2 mb-3 flex items-center justify-between">
              <span>Test-Dokumente</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            </h3>

            <div className="space-y-2">
              {SAMPLE_PIPELINE_DOCUMENTS.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => {
                    setSelectedDoc(doc);
                    setApprovalStatus(doc.status === 'approved' ? 'approved' : 'pending');
                    setActiveStage(doc.status === 'approved' ? 6 : 5);
                  }}
                  className={`w-full text-left p-3 rounded border text-xs transition-all ${
                    selectedDoc.id === doc.id
                      ? 'bg-slate-100 border-emerald-500 text-slate-900 font-medium shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold mb-1 uppercase tracking-tight">
                    <span className="truncate">{doc.docType}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-bold">
                      {Math.round(doc.confidence * 100)}%
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 truncate">{doc.title}</div>
                  <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
                    <span>{doc.sender}</span>
                    <span className="text-emerald-600 font-bold">
                      +{doc.manualProcessingMinutesSaved}m Ersparnis
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Document Input Box */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 border-l-2 border-emerald-500 pl-2 mb-2">
              Freitext-Eingabe Testen
            </h3>
            <p className="text-[11px] text-slate-500 mb-2">
              Füge eine unstrukturierte Kunden-E-Mail ein:
            </p>
            <textarea
              rows={4}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="z. B.: Sehr geehrter Herr Müller, hiermit melde ich einen Wasserschaden in meiner Praxis. Vertrag Nr. V-88910 bei der Gothaer. Schadenhöhe ca. 2.100 €."
              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <button
              onClick={handleExtractCustomDoc}
              disabled={isProcessing || !customText.trim()}
              className="w-full mt-2 py-2 px-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors shadow-sm"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                  <span>KI-Verarbeitung...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Pipeline Analysieren</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Live Human-in-the-Loop Approval UI (8 Cols) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Human-in-the-Loop Cockpit
                </span>
                <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight mt-1">
                  {selectedDoc.title}
                </h3>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] uppercase text-slate-500 font-bold">Klassifizierung:</span>
                <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded border border-slate-200 uppercase tracking-wider">
                  {selectedDoc.docType}
                </span>
              </div>
            </div>

            {/* Extracted JSON Schema vs Raw Document */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              
              {/* Unstructured Raw Input */}
              <div className="bg-slate-50 p-3.5 rounded border border-slate-200">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Unstrukturierter Original-Text</span>
                  <span className="text-[10px] text-slate-400 font-normal">{selectedDoc.sender}</span>
                </div>
                <p className="text-xs text-slate-700 font-mono bg-white p-3 rounded border border-slate-200 leading-relaxed min-h-[130px] whitespace-pre-wrap">
                  {selectedDoc.rawText}
                </p>
              </div>

              {/* Structured JSON AI Extraction */}
              <div className="bg-slate-50 p-3.5 rounded border border-slate-200">
                <div className="text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-emerald-700">Strukturierte KI-Extrahierung</span>
                  <span className="text-[10px] text-slate-600 font-mono font-bold">
                    Score: {Math.round(selectedDoc.confidence * 100)}%
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-500 text-[11px]">Vertrags-Nr:</span>
                    <span className="font-mono font-bold text-slate-900">
                      {selectedDoc.extractedData.contractNumber || 'Keine'}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-500 text-[11px]">Versicherer:</span>
                    <span className="font-semibold text-slate-900">
                      {selectedDoc.extractedData.insurer || 'Unbekannt'}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-500 text-[11px]">Kunden-Match (pgvector):</span>
                    <span className="font-bold text-emerald-600">
                      {selectedDoc.matchedCustomer}
                    </span>
                  </div>
                  {selectedDoc.extractedData.amount && (
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-500 text-[11px]">Betrag / Schaden:</span>
                      <span className="font-bold text-slate-900 font-mono">
                        {selectedDoc.extractedData.amount}
                      </span>
                    </div>
                  )}
                  {selectedDoc.extractedData.dueDate && (
                    <div className="flex justify-between py-1">
                      <span className="text-slate-500 text-[11px]">Stichtag / Frist:</span>
                      <span className="font-bold text-red-600 flex items-center space-x-1 font-mono">
                        <AlertTriangle className="w-3 h-3" />
                        <span>{selectedDoc.extractedData.dueDate}</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Suggested Action & Approval Bar */}
            <div className="bg-slate-900 text-white p-4 rounded border border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                    Vorgeschlagener MVP-Prozess / Antwort
                  </span>
                  <p className="text-xs text-slate-200 font-medium mt-0.5">
                    {selectedDoc.suggestedAction}
                  </p>
                </div>

                <div className="shrink-0 flex items-center space-x-3">
                  {approvalStatus === 'approved' ? (
                    <div className="flex items-center space-x-2 px-3 py-2 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded text-xs font-bold uppercase tracking-wider">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>Freigegeben</span>
                    </div>
                  ) : (
                    <button
                      onClick={handleApprove}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded uppercase tracking-wider flex items-center space-x-2 transition-all"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>1-Klick Freigabe</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Append-Only Audit Log Live Viewer */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 border-l-2 border-emerald-500 pl-2 mb-3 flex items-center space-x-2">
              <History className="w-3.5 h-3.5 text-slate-700" />
              <span>Unveränderbares Audit-Log (GoBD & DSGVO)</span>
            </h4>

            <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
              {auditLogEntries.map((log) => (
                <div
                  key={log.id}
                  className="p-2 bg-slate-50 rounded border border-slate-200 text-[11px] font-mono flex items-center justify-between gap-3"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-400">{log.timestamp}</span>
                    <span className="text-slate-800">{log.action}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-semibold truncate max-w-[110px]">
                    SHA256: {log.hash.substring(0, 8)}...
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
