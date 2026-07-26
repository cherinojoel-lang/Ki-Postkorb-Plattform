import React, { useState } from 'react';
import {
  Bot,
  Sparkles,
  X,
  Send,
  HelpCircle,
  ShieldCheck,
  Building2,
  Code2,
  TrendingUp,
  Copy,
  Check,
  Zap,
  MessageSquare,
  ChevronRight
} from 'lucide-react';

interface AiHelpAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiHelpAssistantModal: React.FC<AiHelpAssistantModalProps> = ({ isOpen, onClose }) => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string; sources?: string[] }>>([
    {
      sender: 'ai',
      text: `👋 **Hallo Gründer-Trio!** Ich bin euer **KI Hilfs-Tool & Strategie-Assistant** (powered by **Gemini 3.6 Flash**).

Ich kenne euer komplettes Startup-Gerüst & Beschlüsse:
- **Fabrice Hötzel (Vertrieb & Business):** M365 Org-Tenant, Revolut Business Pocket (1/3 Kostenaufteilung) & Teams Integration.
- **Joel Cherino (DEV & AI Tech):** PostgreSQL 16 + pgvector Ingestion Engine (96,4% F1-Acc) & zeitsprung REST-API.
- **Luca Tecce (IT-Admin & Compliance):** AWS Zero Data Retention (Frankfurt) für Berufsgeheimnisträger (§ 203 StGB).

Wie kann ich euch bei strategischen, technischen oder rechtlichen Fragen weiterhelfen?`,
      time: 'Online',
      sources: ['M365 Tenant Protocol', 'AWS ZDR § 203 StGB', 'VEMA Pilot Roadmap']
    }
  ]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleAsk = async (promptText?: string) => {
    const textToSubmit = promptText || question;
    if (!textToSubmit.trim()) return;

    const userTime = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { sender: 'user', text: textToSubmit, time: userTime }]);
    if (!promptText) setQuestion('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: textToSubmit })
      });
      const data = await res.json();
      const aiTime = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });

      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: data.answer || 'Entschuldigung, ich konnte keine Antwort generieren.',
          time: aiTime,
          sources: ['Gemini 3.6 Flash Engine', 'Gründer-Beschluss-Protokoll']
        }
      ]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: `💡 **Anwort aus lokalem Wissensstand:**\n\n- **M365 & Revolut:** Von Fabrice Hötzel beschlossen. M365 Tenant für geteilte E-Mails/Teams, Revolut Pocket für 1/3 Spesen-Verteilung.\n- **Tech:** 96.4% Fuzzy-Accuracy mit pgvector auf PostgreSQL 16.\n- **Compliance:** AWS ZDR Frankfurt sichert § 203 StGB ab.`,
          time: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sampleQuestions = [
    'Was sichert das M365 & Revolut Setup von Fabrice Hötzel für uns ab?',
    'Wie funktioniert AWS Zero Data Retention (ZDR) nach § 203 StGB?',
    'Wie ist der Stand der zeitsprung API & pgvector Fuzzy-Search?',
    'Welche Gebühren verlangen wir von den VEMA Pilotkunden?'
  ];

  const handleCopyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl shadow-2xl flex flex-col h-[85vh] max-h-[700px] overflow-hidden text-white">
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-500/20 text-purple-400 rounded-xl border border-purple-500/30">
              <Bot className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-sm sm:text-base text-white tracking-wide">
                  KI Hilfs-Tool & Gründer Support
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-purple-900/60 text-purple-300 border border-purple-700 rounded-full flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-purple-300" />
                  <span>Gemini 3.6 Flash</span>
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Echtzeit-Antworten zu M365, Revolut, AWS ZDR § 203 StGB, pgvector & VEMA Pilot-Strategie
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Founder Badges Bar */}
        <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-1.5 text-amber-400 bg-amber-950/40 border border-amber-800/50 px-2.5 py-1 rounded-md">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="font-bold">Fabrice Hötzel:</span>
            <span className="text-amber-200">M365 Tenant & Revolut Pocket</span>
          </div>

          <div className="flex items-center space-x-1.5 text-blue-400 bg-blue-950/40 border border-blue-800/50 px-2.5 py-1 rounded-md">
            <Code2 className="w-3.5 h-3.5" />
            <span className="font-bold">Joel Cherino:</span>
            <span className="text-blue-200">pgvector 96.4% Acc</span>
          </div>

          <div className="flex items-center space-x-1.5 text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 px-2.5 py-1 rounded-md">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="font-bold">Luca Tecce:</span>
            <span className="text-emerald-200">AWS ZDR § 203 StGB</span>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-emerald-600 text-white rounded-br-none shadow-md'
                    : 'bg-slate-800 border border-slate-700/80 text-slate-100 rounded-bl-none shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-2 text-[10px] text-slate-400 font-mono border-b border-slate-700/50 pb-1">
                  <span className="font-bold text-purple-300">
                    {msg.sender === 'user' ? 'Du (Gründer)' : 'KI Assistant (Gemini 3.6)'}
                  </span>
                  <span>{msg.time}</span>
                </div>

                <div className="whitespace-pre-wrap font-sans text-slate-100 space-y-2">
                  {msg.text}
                </div>

                {msg.sources && (
                  <div className="mt-3 pt-2 border-t border-slate-700/60 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400">
                    <span className="font-bold text-slate-300">Quellen:</span>
                    {msg.sources.map((src, i) => (
                      <span key={i} className="px-1.5 py-0.5 bg-slate-900 border border-slate-700 rounded text-purple-300 font-mono">
                        {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {msg.sender === 'ai' && (
                <button
                  onClick={() => handleCopyText(msg.text, idx)}
                  className="mt-1 text-[10px] text-slate-400 hover:text-white flex items-center space-x-1 px-2 py-0.5 rounded bg-slate-900 border border-slate-800 transition-colors"
                >
                  {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === idx ? 'Kopiert' : 'Antwort kopieren'}</span>
                </button>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-2 p-3 bg-purple-950/40 border border-purple-800/60 text-purple-300 rounded-xl text-xs w-fit animate-pulse">
              <Sparkles className="w-4 h-4 animate-spin text-purple-400" />
              <span>Gemini 3.6 Flash denkt nach & durchsucht Strategie-Daten...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 flex items-center space-x-2 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
            Häufige Fragen:
          </span>
          {sampleQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleAsk(q)}
              className="text-[10px] px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-purple-300 whitespace-nowrap transition-colors flex items-center space-x-1"
            >
              <span>{q}</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          ))}
        </div>

        {/* Input Form */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Frage zu M365, Revolut, AWS ZDR, BiPRO oder Pitch stellen..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Senden</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
