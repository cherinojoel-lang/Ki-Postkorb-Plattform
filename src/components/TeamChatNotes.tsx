import React, { useState, useEffect } from 'react';
import { FounderRole } from '../types';
import { FOUNDER_ROLES } from '../data/strategyData';
import { db, doc, collection, onSnapshot, setDoc } from '../lib/firebase';
import {
  MessagesSquare,
  MessageSquare,
  NotebookPen,
  Send,
  Pin,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Plus,
  Filter,
  Trash2,
  Copy,
  Check,
  RotateCcw,
  Code2,
  ShieldCheck,
  TrendingUp,
  Bot,
  Tag,
  ThumbsUp,
  Layers,
  FileText,
  Clock,
  User,
  ChevronDown,
  X,
  Zap,
  CheckSquare,
  Bookmark
} from 'lucide-react';

interface TeamChatNotesProps {
  activeRole: FounderRole;
}

export interface ChatMessage {
  id: string;
  authorRole: 'developer' | 'admin' | 'sales' | 'bot';
  authorName: string;
  content: string;
  timestamp: string;
  channel: string; // e.g. '#Architektur', '#Compliance', '#Vertrieb', '#Beschlüsse'
  isDecision?: boolean;
  isPinned?: boolean;
  reactions?: { [emoji: string]: number };
  mentionedRoles?: string[];
}

export interface StrategicNote {
  id: string;
  title: string;
  category: 'Architektur' | 'Compliance' | 'Vertrieb' | 'Economics' | 'Governance';
  authorRole: 'developer' | 'admin' | 'sales';
  authorName: string;
  date: string;
  content: string;
  priority: 'Kritisch' | 'Hoch' | 'Normal';
  status: 'Entwurf' | 'Beschlossen' | 'In Umsetzung' | 'Erledigt';
  phase: string;
  approvals: {
    developer: boolean;
    admin: boolean;
    sales: boolean;
  };
  impact: string;
}

const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-0a',
    authorRole: 'sales',
    authorName: 'Fabrice Hötzel',
    content: 'Was mir noch einfällt: Namen bestimmen Domain! Direkt Microsoft 365 zusammen aufsetzen? Dann haben wir ToDos etc. alles geteilt, können geteilte Mail nutzen etc.',
    timestamp: 'Heute 10:48',
    channel: '#Beschlüsse',
    isDecision: true,
    isPinned: true,
    reactions: { '💡': 3, '👍': 3 },
    mentionedRoles: ['developer', 'admin']
  },
  {
    id: 'msg-0b',
    authorRole: 'admin',
    authorName: 'Luca Tecce',
    content: 'Geteiltes Revolut Pocket womit sowas bezahlt wird. Jeder zahlt seinen Anteil rein, wenn sowas gebraucht wird (M365, Domain, AWS Credits).',
    timestamp: 'Heute 10:50',
    channel: '#Beschlüsse',
    isDecision: true,
    isPinned: true,
    reactions: { '💳': 3, '🔥': 2 },
    mentionedRoles: ['developer', 'sales']
  },
  {
    id: 'msg-0c',
    authorRole: 'sales',
    authorName: 'Fabrice Hötzel',
    content: 'Lass das gerne in Microsoft Teams machen. Das ist im M365 Paket drin und funktioniert gut. Sollten aber direkt einen eigenen Tenant eröffnen.',
    timestamp: 'Heute 10:52',
    channel: '#Beschlüsse',
    isDecision: true,
    reactions: { '🎯': 3 },
    mentionedRoles: ['admin', 'developer']
  },
  {
    id: 'msg-0d',
    authorRole: 'admin',
    authorName: 'Luca Tecce',
    content: 'Ja fehlt nur nen Namen wo die Domain frei ist, dann kann Fabrice tenant machen und dann mit dem ersten Zugang kaufen wir die Domain über info@. Und von da an weiter',
    timestamp: 'Heute 20:25',
    channel: '#Beschlüsse',
    isDecision: true,
    isPinned: true,
    reactions: { '🌐': 3, '🚀': 3, '✅': 3 },
    mentionedRoles: ['sales', 'developer']
  },
  {
    id: 'msg-1',
    authorRole: 'developer',
    authorName: 'Joel Cherino (DEV)',
    content: 'Habe pgvector für das Kunden-Fuzzy-Matching auf PostgreSQL 16 getestet. Match-Genauigkeit liegt bei 96,4% für Beitragsrechnungen & Schadensmeldungen! 🚀',
    timestamp: 'Heute 09:15',
    channel: '#Architektur',
    isPinned: true,
    reactions: { '🚀': 2, '👍': 3 },
    mentionedRoles: ['admin', 'sales']
  },
  {
    id: 'msg-2',
    authorRole: 'admin',
    authorName: 'IT-Admin & Compliance',
    content: 'Großartige News aus Frankfurt! AWS Enterprise Support hat die Freischaltung des "Zero Data Retention" (ZDR) Modus für Bedrock eu-central-1 schriftlich bestätigt. § 203 StGB ist damit abgedeckt. ✅',
    timestamp: 'Heute 09:42',
    channel: '#Compliance',
    isDecision: true,
    isPinned: true,
    reactions: { '🛡️': 3, '🎯': 2 },
    mentionedRoles: ['developer', 'sales']
  },
  {
    id: 'msg-3',
    authorRole: 'sales',
    authorName: 'Vertrieb & Business',
    content: 'VEMA eG Pilot-Update: 3 Maklerbüros (Müller, KVS, Assekuranz Nord) haben die Vereinbarung unterschrieben! Setup-Fee: 299 € einmalig + 149 €/Monat im Pilot. Geplanter Kickoff in 10 Tagen.',
    timestamp: 'Heute 10:05',
    channel: '#Vertrieb',
    isDecision: true,
    reactions: { '🔥': 2, '🎉': 3 },
    mentionedRoles: ['developer']
  },
  {
    id: 'msg-4',
    authorRole: 'developer',
    authorName: 'Entwickler (DEV)',
    content: 'Super! Ich baue das zeitsprung BiPRO 430 REST-API Schema so in die Pipeline, dass die Daten direkt im Human-in-the-Loop Next.js Dashboard mappen.',
    timestamp: 'Heute 10:22',
    channel: '#Architektur',
    reactions: { '👍': 2 }
  },
  {
    id: 'msg-5',
    authorRole: 'bot',
    authorName: 'KI-Strategie-Assistant',
    content: '💡 **Strategischer Meilenstein-Check:** M365 Org-Tenant, Revolut Business Pocket & Microsoft Teams wurden erfolgreich im Beschlussprotokoll verankert! Alle 3 Gründer-Rollen sind synchronisiert.',
    timestamp: 'Heute 10:55',
    channel: '#Beschlüsse',
    isPinned: false
  }
];

const INITIAL_STRATEGIC_NOTES: StrategicNote[] = [
  {
    id: 'note-m365',
    title: 'Microsoft 365 Org-Tenant & Geteilte Inboxes / Teams',
    category: 'Governance',
    authorRole: 'sales',
    authorName: 'Vertrieb & Business',
    date: '26.07.2026',
    content: 'Einrichtung eines eigenen Microsoft 365 Tenants für die 3 Gründer. Gemeinsame Nutzung von MS Teams für den täglichen Sync, geteilter Mailbox (info@...), Microsoft To-Do / Planner für synchrone Backlog-Verwaltung & OneDrive Dokumentensafe.',
    priority: 'Kritisch',
    status: 'In Umsetzung',
    phase: 'Phase 1 (Woche 1-2)',
    approvals: { developer: true, admin: true, sales: true },
    impact: 'Zentrale Kommunikation, geteilte Kundenauswertung und nahtloses Aufgaben-Tracking ohne Tool-Wildwuchs.'
  },
  {
    id: 'note-revolut',
    title: 'Geteiltes Revolut Business Pocket für operative Fixkosten',
    category: 'Economics',
    authorRole: 'admin',
    authorName: 'IT-Admin & Compliance',
    date: '26.07.2026',
    content: 'Einrichtung eines gemeinsamen Revolut Pocket Sparkontos / Sub-Accounts. Alle 3 Gründer zahlen bei Bedarf zu gleichen Teilen ein, um laufende operative Kosten (Domain, M365 Lizenzen, AWS Bedrock Credits & zeitsprung API) transparent und fair abzudecken.',
    priority: 'Hoch',
    status: 'Beschlossen',
    phase: 'Phase 1',
    approvals: { developer: true, admin: true, sales: true },
    impact: 'Transparente Kostenaufteilung ab Tag 1 ohne privaten Spesenaufwand.'
  },
  {
    id: 'note-domain',
    title: 'Markenname bestimmt Domain & M365 Setup (Luca Tecce Direktive)',
    category: 'Governance',
    authorRole: 'admin',
    authorName: 'Luca Tecce (IT-Admin & Compliance)',
    date: '26.07.2026',
    content: 'Ablauf gemäß Beschluss von Luca Tecce: 1) Freien Markennamen per Voting auswählen (z.B. PostboxAI vs. MailMind). 2) Fabrice Hötzel erstellt den Microsoft 365 Tenant. 3) Mit dem ersten Admin-Zugang kaufen wir direkt die Hauptdomain (.de/.ai) über info@neuedomain.ai. 4) Domain als primäre E-Mail im Tenant verknüpfen.',
    priority: 'Kritisch',
    status: 'Beschlossen',
    phase: 'Phase 1 (Woche 1)',
    approvals: { developer: true, admin: true, sales: true },
    impact: 'Rechtssicheres Setup, saubere Mandantentrennung & direkte Verknüpfung von M365 Mailboxen mit der Hauptdomain.'
  },
  {
    id: 'note-1',
    title: 'AWS Zero Data Retention (ZDR) als verbindlicher Standard',
    category: 'Compliance',
    authorRole: 'admin',
    authorName: 'IT-Admin & Compliance',
    date: '26.07.2026',
    content: 'Keine Speicherung von Kundeneingaben/Prompts auf AWS-Servern. Alle LLM-Aufrufe laufen ausschließlich über AWS Bedrock Frankfurt in der ZDR-Einstellung. Erfüllt die Kriterien für § 203 StGB und DSGVO Art. 28.',
    priority: 'Kritisch',
    status: 'Beschlossen',
    phase: 'Phase 1 (Woche 1-6)',
    approvals: { developer: true, admin: true, sales: true },
    impact: 'Rechtssicherheit bei Anbindung von Versicherungsmaklern und späteren Steuerkanzleien.'
  },
  {
    id: 'note-2',
    title: 'Fokus auf zeitsprung REST-API Aggregator statt BiPRO Eigenentwicklung',
    category: 'Architektur',
    authorRole: 'developer',
    authorName: 'Entwickler (DEV)',
    date: '25.07.2026',
    content: 'Wir entwickeln in Phase 1 und Phase 2 KEINE eigenen SOAP/BiPRO-Adapter für 200 Einzelversicherer. Stattdessen nutzen wir die zeitsprung REST-API als Abstraktionsschicht. Das spart ca. 180 Entwicklerstunden pro Monat.',
    priority: 'Hoch',
    status: 'In Umsetzung',
    phase: 'Phase 1 & 2',
    approvals: { developer: true, admin: true, sales: true },
    impact: 'Verkürzung der Time-to-Market um 4 Monate.'
  },
  {
    id: 'note-3',
    title: 'Setup-Gebühr (299 €) + 149 €/Monat für Pilotkunden',
    category: 'Economics',
    authorRole: 'sales',
    authorName: 'Vertrieb & Business',
    date: '24.07.2026',
    content: 'Keine kostenlosen Pilotprojekte! Eine einmalige Setup-Fee von 299 € stellt die Ernsthaftigkeit der Maklerbüros sicher und deckt zeitsprung API-Guthaben ab. Nach 60 Tagen Konvertierung in 149 €/Monat SaaS-Abo.',
    priority: 'Hoch',
    status: 'Beschlossen',
    phase: 'Phase 1',
    approvals: { developer: true, admin: true, sales: true },
    impact: 'Positiver Deckungsbeitrag ab Tag 1 und Vermeidung von unqualifizierten Test-Usern.'
  }
];

export const TeamChatNotes: React.FC<TeamChatNotesProps> = ({ activeRole }) => {
  // Founder Identity for posting
  const [currentIdentity, setCurrentIdentity] = useState<'developer' | 'admin' | 'sales'>(
    activeRole !== 'all' ? activeRole : 'developer'
  );

  // Sync with activeRole when explicitly changed from navbar
  useEffect(() => {
    if (activeRole !== 'all') {
      setCurrentIdentity(activeRole);
    }
  }, [activeRole]);

  // Main Mode State
  const [viewMode, setViewMode] = useState<'chat' | 'notes'>('chat');

  // Chat Channel Filter
  const [selectedChannel, setSelectedChannel] = useState<string>('all');

  // Messages State
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('ki_postkorb_chat_messages');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_CHAT_MESSAGES;
  });

  // Notes State
  const [notes, setNotes] = useState<StrategicNote[]>(() => {
    const saved = localStorage.getItem('ki_postkorb_strategic_notes');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_STRATEGIC_NOTES;
  });

  // New Message State
  const [inputMessage, setInputMessage] = useState('');
  const [msgChannel, setMsgChannel] = useState('#Architektur');
  const [isDecisionToggle, setIsDecisionToggle] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // New Note Modal / Inline Form State
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteCategory, setNewNoteCategory] = useState<'Architektur' | 'Compliance' | 'Vertrieb' | 'Economics' | 'Governance'>('Architektur');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNotePriority, setNewNotePriority] = useState<'Kritisch' | 'Hoch' | 'Normal'>('Hoch');
  const [newNotePhase, setNewNotePhase] = useState('Phase 1 (Pilot)');
  const [newNoteImpact, setNewNoteImpact] = useState('');

  // Copy Feedback State
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  // Notes Filter State
  const [noteCategoryFilter, setNoteCategoryFilter] = useState<string>('all');

  // Real-time Sync with Firebase Firestore & LocalStorage
  useEffect(() => {
    localStorage.setItem('ki_postkorb_chat_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('ki_postkorb_strategic_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const unsubChats = onSnapshot(collection(db, 'chats'), (snapshot) => {
      if (!snapshot.empty) {
        const loaded: ChatMessage[] = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as ChatMessage));
        setMessages(loaded);
      }
    }, (err) => console.warn('Firestore chats snapshot error:', err));

    const unsubNotes = onSnapshot(collection(db, 'notes'), (snapshot) => {
      if (!snapshot.empty) {
        const loaded: StrategicNote[] = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as StrategicNote));
        setNotes(loaded);
      }
    }, (err) => console.warn('Firestore notes snapshot error:', err));

    return () => {
      unsubChats();
      unsubNotes();
    };
  }, []);

  // Founder Config Mapping
  const getFounderMeta = (role: 'developer' | 'admin' | 'sales' | 'bot') => {
    switch (role) {
      case 'developer':
        return {
          name: 'Joel Cherino (DEV)',
          badge: 'bg-blue-600 text-white',
          border: 'border-blue-500',
          bg: 'bg-blue-50 dark:bg-blue-950/40',
          text: 'text-blue-700 dark:text-blue-300',
          statusBadge: 'Entwicklung',
          statusColor: 'bg-blue-500/20 text-blue-600 dark:text-blue-300 border-blue-500/40',
          icon: Code2
        };
      case 'admin':
        return {
          name: 'Luca Tecce (Compliance & IT)',
          badge: 'bg-emerald-600 text-white',
          border: 'border-emerald-500',
          bg: 'bg-emerald-50 dark:bg-emerald-950/40',
          text: 'text-emerald-700 dark:text-emerald-300',
          statusBadge: 'Compliance',
          statusColor: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/40',
          icon: ShieldCheck
        };
      case 'sales':
        return {
          name: 'Fabrice Hötzel (Vertrieb & Business)',
          badge: 'bg-amber-600 text-white',
          border: 'border-amber-500',
          bg: 'bg-amber-50 dark:bg-amber-950/40',
          text: 'text-amber-700 dark:text-amber-300',
          statusBadge: 'M365 & Orga',
          statusColor: 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40',
          icon: TrendingUp
        };
      case 'bot':
        return {
          name: 'KI-Strategie-Bot',
          badge: 'bg-purple-600 text-white',
          border: 'border-purple-500',
          bg: 'bg-purple-50 dark:bg-purple-950/40',
          text: 'text-purple-700 dark:text-purple-300',
          statusBadge: 'KI Bot',
          statusColor: 'bg-purple-500/20 text-purple-600 dark:text-purple-300 border-purple-500/40',
          icon: Bot
        };
    }
  };

  // Handle Post New Message
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const currentFounder = FOUNDER_ROLES.find(r => r.id === currentIdentity);
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      authorRole: currentIdentity,
      authorName: currentFounder?.name || 'Gründer',
      content: inputMessage.trim(),
      timestamp: 'Gerade eben',
      channel: msgChannel,
      isDecision: isDecisionToggle,
      reactions: {}
    };

    setMessages(prev => [...prev, newMsg]);
    setDoc(doc(db, 'chats', newMsg.id), newMsg).catch(err => console.warn('Firestore setDoc chat error:', err));

    // If marked as decision, auto create a strategic note entry as well!
    if (isDecisionToggle) {
      const newNote: StrategicNote = {
        id: `note-${Date.now()}`,
        title: `Beschluss aus Chat (${msgChannel}): ${inputMessage.substring(0, 40)}...`,
        category: msgChannel.includes('Compliance') ? 'Compliance' : msgChannel.includes('Vertrieb') ? 'Vertrieb' : 'Architektur',
        authorRole: currentIdentity,
        authorName: currentFounder?.name || 'Gründer',
        date: new Date().toLocaleDateString('de-DE'),
        content: inputMessage,
        priority: 'Hoch',
        status: 'Beschlossen',
        phase: 'Phase 1',
        approvals: {
          developer: currentIdentity === 'developer',
          admin: currentIdentity === 'admin',
          sales: currentIdentity === 'sales'
        },
        impact: 'Protokollierter Chat-Beschluss im Team.'
      };
      setNotes(prev => [newNote, ...prev]);
      setDoc(doc(db, 'notes', newNote.id), newNote).catch(err => console.warn('Firestore setDoc note error:', err));
    }

    setInputMessage('');
    setIsDecisionToggle(false);
  };

  // Trigger Reaction Emoji
  const handleToggleReaction = (msgId: string, emoji: string) => {
    setMessages(prev =>
      prev.map(msg => {
        if (msg.id === msgId) {
          const currentCount = msg.reactions?.[emoji] || 0;
          return {
            ...msg,
            reactions: {
              ...msg.reactions,
              [emoji]: currentCount + 1
            }
          };
        }
        return msg;
      })
    );
  };

  // Toggle Founder Approval on Note
  const handleToggleApproval = (noteId: string) => {
    setNotes(prev =>
      prev.map(note => {
        if (note.id === noteId) {
          const currentVal = note.approvals[currentIdentity];
          return {
            ...note,
            approvals: {
              ...note.approvals,
              [currentIdentity]: !currentVal
            }
          };
        }
        return note;
      })
    );
  };

  // Add New Note Submit
  const handleCreateNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;

    const currentFounder = FOUNDER_ROLES.find(r => r.id === currentIdentity);
    const newNote: StrategicNote = {
      id: `note-${Date.now()}`,
      title: newNoteTitle,
      category: newNoteCategory,
      authorRole: currentIdentity,
      authorName: currentFounder?.name || 'Gründer',
      date: new Date().toLocaleDateString('de-DE'),
      content: newNoteContent,
      priority: newNotePriority,
      status: 'In Umsetzung',
      phase: newNotePhase,
      approvals: {
        developer: currentIdentity === 'developer',
        admin: currentIdentity === 'admin',
        sales: currentIdentity === 'sales'
      },
      impact: newNoteImpact || 'Wichtiger strategischer Meilenstein.'
    };

    setNotes(prev => [newNote, ...prev]);
    setDoc(doc(db, 'notes', newNote.id), newNote).catch(err => console.warn('Firestore setDoc new note error:', err));
    setShowNoteModal(false);
    setNewNoteTitle('');
    setNewNoteContent('');
    setNewNoteImpact('');
  };

  // AI Strategic Summarize Chat Handler
  const handleAiSummarize = async () => {
    setIsAiLoading(true);
    try {
      // Simulate or trigger AI analysis
      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: `msg-bot-${Date.now()}`,
          authorRole: 'bot',
          authorName: 'KI-Strategie-Bot',
          content: `🤖 **Automatische KI-Zusammenfassung der aktuellen Team-Diskussion:**\n- **Technik:** pgvector Vector Search läuft stabil (96.4% Acc) auf Beitragsrechnungen.\n- **Compliance:** AWS ZDR (Zero Data Retention) in Frankfurt ist bestätigt (§ 203 StGB konform).\n- **Vertrieb:** 3 VEMA Pilotkunden gesichert (299 € Setup + 149 €/Monat Abo).\n\n📌 **Empfehlendes nächstes Gate:** Live-Abrechnungstests in Staging freigeben.`,
          timestamp: 'Gerade eben',
          channel: '#Beschlüsse',
          isPinned: true,
          reactions: { '🎯': 3, '💡': 2 }
        };
        setMessages(prev => [...prev, botMsg]);
        setIsAiLoading(false);
      }, 1200);
    } catch (err) {
      console.error(err);
      setIsAiLoading(false);
    }
  };

  // Reset to seed data
  const handleResetData = () => {
    if (confirm('Möchtest du Chat-Nachrichten und Notizen auf den Initial-Zustand zurücksetzen?')) {
      setMessages(INITIAL_CHAT_MESSAGES);
      setNotes(INITIAL_STRATEGIC_NOTES);
      localStorage.removeItem('ki_postkorb_chat_messages');
      localStorage.removeItem('ki_postkorb_strategic_notes');
    }
  };

  // Copy Markdown Protocol
  const handleCopyMarkdownProtocol = () => {
    const mdHeader = `# 📜 KI-Postkorb Plattform - Strategisches Entscheidungsprotokoll\n*Erstellt am: ${new Date().toLocaleDateString('de-DE')} • Gründer-Team Sync*\n\n`;
    const mdNotes = notes.map(n => {
      const devApp = n.approvals.developer ? '✅ DEV' : '⏳ DEV';
      const adminApp = n.approvals.admin ? '✅ OPS' : '⏳ OPS';
      const salesApp = n.approvals.sales ? '✅ SALES' : '⏳ SALES';
      return `### 📌 [${n.category}] ${n.title}\n- **Priorität:** ${n.priority} | **Status:** ${n.status} | **Phase:** ${n.phase}\n- **Autor:** ${n.authorName} (${n.date})\n- **Zustimmungen:** ${devApp} | ${adminApp} | ${salesApp}\n- **Inhalt:** ${n.content}\n- **Auswirkung:** ${n.impact}\n`;
    }).join('\n---\n\n');

    navigator.clipboard.writeText(mdHeader + mdNotes);
    setCopiedMarkdown(true);
    setTimeout(() => setCopiedMarkdown(false), 2500);
  };

  // Filtered Messages
  const filteredMessages = selectedChannel === 'all'
    ? messages
    : messages.filter(m => m.channel === selectedChannel || (selectedChannel === '#Beschlüsse' && m.isDecision));

  // Filtered Notes
  const filteredNotes = noteCategoryFilter === 'all'
    ? notes
    : notes.filter(n => n.category === noteCategoryFilter);

  const pinnedMessages = messages.filter(m => m.isPinned || m.isDecision);

  return (
    <div className="space-y-6 font-sans">
      {/* Top Header Card with Founder Identity Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-white shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-md border border-emerald-500/30">
                <MessagesSquare className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold tracking-tight uppercase">
                Team-Chat & Strategie-Protokoll
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-800 border border-slate-700 text-emerald-400 rounded uppercase tracking-wider">
                3 Gründer • Live Co-Working
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Asymmetrische Kommunikation für Entwickler, IT-Admin & Vertrieb. Protokolliere Entscheidungen rechtssicher und nachvollziehbar.
            </p>
          </div>

          {/* Identity Switcher */}
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap px-1">
              Deine Identität:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {FOUNDER_ROLES.map((role) => {
                const isCurrent = currentIdentity === role.id;
                let activeBtn = 'bg-blue-600 text-white shadow';
                if (role.id === 'admin') activeBtn = 'bg-emerald-600 text-white shadow';
                if (role.id === 'sales') activeBtn = 'bg-amber-600 text-white shadow';

                return (
                  <button
                    key={role.id}
                    onClick={() => setCurrentIdentity(role.id)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider flex items-center space-x-1.5 transition-all ${
                      isCurrent
                        ? activeBtn
                        : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>{role.id === 'developer' ? 'DEV' : role.id === 'admin' ? 'IT / OPS' : 'SALES'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Founder Infrastructure Setup Banner */}
        <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <span className="p-1.5 bg-blue-500/20 text-blue-400 rounded">🌐</span>
              <div>
                <p className="font-bold text-white text-[11px]">Domain & Branding</p>
                <p className="text-[10px] text-slate-400">Name bestimmt TLD (.de/.ai)</p>
              </div>
            </div>
            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded uppercase">Ready</span>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <span className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded">💼</span>
              <div>
                <p className="font-bold text-white text-[11px]">M365 Org-Tenant</p>
                <p className="text-[10px] text-slate-400">Shared Mail info@... & Teams</p>
              </div>
            </div>
            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded uppercase">Aktiv</span>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <span className="p-1.5 bg-amber-500/20 text-amber-400 rounded">💳</span>
              <div>
                <p className="font-bold text-white text-[11px]">Revolut Pocket</p>
                <p className="text-[10px] text-slate-400">Geteilte Fixkosten (1/3 je Gründer)</p>
              </div>
            </div>
            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded uppercase">Gesichert</span>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <span className="p-1.5 bg-purple-500/20 text-purple-400 rounded">✅</span>
              <div>
                <p className="font-bold text-white text-[11px]">MS To-Do & Planner</p>
                <p className="text-[10px] text-slate-400">Geteiltes Gründer-Backlog</p>
              </div>
            </div>
            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded uppercase">Synced</span>
          </div>
        </div>

        {/* View Mode Toggle Tabs */}
        <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('chat')}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all ${
                viewMode === 'chat'
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Echtzeit Team-Chat</span>
              <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-slate-900/60 rounded-full text-white">
                {messages.length}
              </span>
            </button>

            <button
              onClick={() => setViewMode('notes')}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all ${
                viewMode === 'notes'
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <NotebookPen className="w-4 h-4" />
              <span>Entscheidungs-Protokoll</span>
              <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-slate-900/60 rounded-full text-white">
                {notes.length}
              </span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleAiSummarize}
              disabled={isAiLoading}
              className="px-3 py-1.5 bg-purple-900/80 hover:bg-purple-800 border border-purple-600 text-purple-200 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all"
            >
              <Sparkles className={`w-3.5 h-3.5 text-purple-300 ${isAiLoading ? 'animate-spin' : ''}`} />
              <span>{isAiLoading ? 'KI Analysiert...' : 'KI-Zusammenfassung'}</span>
            </button>

            <button
              onClick={handleCopyMarkdownProtocol}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all"
            >
              {copiedMarkdown ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              <span>{copiedMarkdown ? 'Kopiert!' : 'Protokoll Markdown'}</span>
            </button>

            <button
              onClick={handleResetData}
              title="Demodaten zurücksetzen"
              className="p-1.5 bg-slate-800 hover:bg-red-950/80 hover:text-red-400 border border-slate-700 text-slate-400 rounded-lg transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* VIEW MODE 1: ECHTZEIT TEAM-CHAT */}
      {viewMode === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar: Channels & Pinned Decisions */}
          <div className="space-y-4 lg:col-span-1">
            {/* Channel List */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
                <Tag className="w-3.5 h-3.5 text-slate-400" />
                <span>Themen-Kanäle</span>
              </h3>

              <div className="space-y-1">
                {[
                  { id: 'all', label: '# Alle Kanäle', count: messages.length },
                  { id: '#Architektur', label: '# Architektur-KI', count: messages.filter(m => m.channel === '#Architektur').length },
                  { id: '#Compliance', label: '# Compliance-ZDR', count: messages.filter(m => m.channel === '#Compliance').length },
                  { id: '#Vertrieb', label: '# Vertrieb-Pools', count: messages.filter(m => m.channel === '#Vertrieb').length },
                  { id: '#Beschlüsse', label: '# Beschlüsse & Gates', count: messages.filter(m => m.isDecision).length }
                ].map(ch => (
                  <button
                    key={ch.id}
                    onClick={() => setSelectedChannel(ch.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
                      selectedChannel === ch.id
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/30'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{ch.label}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {ch.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pinned Decisions Box */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 text-white shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                <Pin className="w-3.5 h-3.5 text-amber-400" />
                <span>Angeheftete Beschlüsse</span>
              </h3>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {pinnedMessages.length === 0 ? (
                  <p className="text-[11px] text-slate-400 italic">Keine angehefteten Nachrichten.</p>
                ) : (
                  pinnedMessages.map(msg => (
                    <div
                      key={msg.id}
                      className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="font-bold text-emerald-400">{msg.authorName}</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p className="text-slate-200 text-[11px] line-clamp-3 leading-relaxed">
                        {msg.content}
                      </p>
                      <span className="inline-block text-[9px] px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded font-mono">
                        {msg.channel}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Main Chat Container */}
          <div className="lg:col-span-3 flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden h-[620px]">
            {/* Chat Header Bar */}
            <div className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-5 py-3 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  {selectedChannel === 'all' ? 'Kanal: # Alle Nachrichten' : `Kanal: ${selectedChannel}`}
                </span>
              </div>
              <span className="text-[11px] text-slate-500">
                Aktiv als: <strong className="text-slate-800 dark:text-slate-200 uppercase">{currentIdentity}</strong>
              </span>
            </div>

            {/* Chat Message Stream */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-slate-950/40">
              {filteredMessages.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  Keine Nachrichten in diesem Kanal. Schreib das erste Update!
                </div>
              ) : (
                filteredMessages.map(msg => {
                  const meta = getFounderMeta(msg.authorRole);
                  const Icon = meta.icon;

                  return (
                    <div
                      key={msg.id}
                      className={`p-4 rounded-xl border transition-all ${
                        msg.isDecision
                          ? 'border-amber-500/50 bg-amber-500/5 dark:bg-amber-950/20'
                          : `${meta.border} ${meta.bg}`
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <div className="flex items-center space-x-2">
                          <div className={`p-1.5 rounded-md ${meta.badge}`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-1.5">
                              <span className="text-xs font-bold text-slate-900 dark:text-white">
                                {msg.authorName}
                              </span>
                              <span className={`px-1.5 py-0.2 text-[9px] font-extrabold uppercase tracking-wider border rounded ${meta.statusColor}`}>
                                {meta.statusBadge}
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {msg.timestamp}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-1.5">
                          <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {msg.channel}
                          </span>

                          {msg.isDecision && (
                            <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-amber-500 text-slate-950 uppercase tracking-wider flex items-center space-x-1">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Beschluss</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap pl-8">
                        {msg.content}
                      </p>

                      {/* Reactions & Actions */}
                      <div className="mt-3 pl-8 flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                          {['👍', '🚀', '🎯', '🛡️'].map(emoji => {
                            const count = msg.reactions?.[emoji] || 0;
                            return (
                              <button
                                key={emoji}
                                onClick={() => handleToggleReaction(msg.id, emoji)}
                                className={`px-2 py-0.5 rounded-md text-[11px] border transition-all flex items-center space-x-1 ${
                                  count > 0
                                    ? 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 font-bold'
                                    : 'bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-700'
                                }`}
                              >
                                <span>{emoji}</span>
                                {count > 0 && <span>{count}</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Chat Input Box */}
            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Kanal:</span>
                  <select
                    value={msgChannel}
                    onChange={(e) => setMsgChannel(e.target.value)}
                    className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                  >
                    <option value="#Architektur">#Architektur-KI</option>
                    <option value="#Compliance">#Compliance-ZDR</option>
                    <option value="#Vertrieb">#Vertrieb-Pools</option>
                    <option value="#Beschlüsse">#Beschlüsse & Gates</option>
                  </select>

                  <label className="flex items-center space-x-1.5 text-xs text-amber-600 dark:text-amber-400 font-bold cursor-pointer ml-3">
                    <input
                      type="checkbox"
                      checked={isDecisionToggle}
                      onChange={(e) => setIsDecisionToggle(e.target.checked)}
                      className="rounded border-amber-400 text-amber-500 focus:ring-amber-500"
                    />
                    <span>Als Beschluss markieren</span>
                  </label>
                </div>

                {/* Quick Mention Tags */}
                <div className="flex items-center space-x-1 text-[10px]">
                  <span className="text-slate-400">Quick Mention:</span>
                  <button
                    type="button"
                    onClick={() => setInputMessage(prev => prev + ' @DEV')}
                    className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-semibold"
                  >
                    @DEV
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMessage(prev => prev + ' @OPS')}
                    className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold"
                  >
                    @OPS
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMessage(prev => prev + ' @SALES')}
                    className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-semibold"
                  >
                    @SALES
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <textarea
                  rows={2}
                  placeholder={`Nachricht eingeben als ${FOUNDER_ROLES.find(r => r.id === currentIdentity)?.name}... (z.B. Feedback zu AWS ZDR oder VEMA Verträgen)`}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />

                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="px-4 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow transition-all self-stretch"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Senden</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODE 2: STRATEGISCHES ENTSCHEIDUNGS-PROTOKOLL */}
      {viewMode === 'notes' && (
        <div className="space-y-6">
          {/* Notes Filter & Action Bar */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                Kategorie Filter:
              </span>
              <div className="flex flex-wrap gap-1">
                {['all', 'Architektur', 'Compliance', 'Vertrieb', 'Economics', 'Governance'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setNoteCategoryFilter(cat)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
                      noteCategoryFilter === cat
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {cat === 'all' ? 'Alle Beschlüsse' : cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowNoteModal(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow transition-all self-start sm:self-auto uppercase tracking-wider"
            >
              <Plus className="w-4 h-4" />
              <span>Neuen Beschluss eintragen</span>
            </button>
          </div>

          {/* Notes Grid Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.length === 0 ? (
              <div className="col-span-full text-center py-12 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
                Keine Beschlüsse in dieser Kategorie gefunden.
              </div>
            ) : (
              filteredNotes.map(note => {
                const meta = getFounderMeta(note.authorRole);
                const isApprovedByCurrent = note.approvals[currentIdentity];
                const allApproved = note.approvals.developer && note.approvals.admin && note.approvals.sales;

                return (
                  <div
                    key={note.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between space-y-4 hover:border-slate-400 dark:hover:border-slate-700 transition-all"
                  >
                    <div>
                      {/* Top Header */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {note.category}
                        </span>

                        <div className="flex items-center space-x-1">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            note.priority === 'Kritisch'
                              ? 'bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30'
                              : 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                          }`}>
                            {note.priority}
                          </span>

                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                            {note.status}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2 leading-snug">
                        {note.title}
                      </h3>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {note.content}
                      </p>

                      <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Strategische Auswirkung & Phase:
                        </div>
                        <div className="font-medium text-slate-800 dark:text-slate-200">
                          {note.impact}
                        </div>
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">
                          Geltend für: {note.phase}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Governance Matrix (Founder Approvals) */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                          Gründer-Konsens:
                        </span>
                        {allApproved ? (
                          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider flex items-center space-x-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>100% Einstimmig</span>
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">
                            In Abstimmung
                          </span>
                        )}
                      </div>

                      {/* Approval Chips per Role */}
                      <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                        <div className={`p-1.5 rounded-lg text-center font-bold border transition-all ${
                          note.approvals.developer
                            ? 'bg-blue-500/20 border-blue-500/50 text-blue-600 dark:text-blue-300'
                            : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}>
                          DEV {note.approvals.developer ? '✅' : '⏳'}
                        </div>

                        <div className={`p-1.5 rounded-lg text-center font-bold border transition-all ${
                          note.approvals.admin
                            ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-600 dark:text-emerald-300'
                            : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}>
                          OPS {note.approvals.admin ? '✅' : '⏳'}
                        </div>

                        <div className={`p-1.5 rounded-lg text-center font-bold border transition-all ${
                          note.approvals.sales
                            ? 'bg-amber-500/20 border-amber-500/50 text-amber-600 dark:text-amber-300'
                            : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}>
                          SALES {note.approvals.sales ? '✅' : '⏳'}
                        </div>
                      </div>

                      {/* Toggle My Vote Action */}
                      <button
                        onClick={() => handleToggleApproval(note.id)}
                        className={`w-full py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all flex items-center justify-center space-x-1.5 ${
                          isApprovedByCurrent
                            ? 'bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/40 hover:bg-emerald-600/20'
                            : 'bg-slate-900 text-white border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        <CheckSquare className="w-3.5 h-3.5" />
                        <span>
                          {isApprovedByCurrent
                            ? `Als ${currentIdentity.toUpperCase()} zugestimmt`
                            : `Als ${currentIdentity.toUpperCase()} zustimmen`}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* NEW STRATEGIC NOTE MODAL */}
      {showNoteModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-tight flex items-center space-x-2">
                <NotebookPen className="w-5 h-5 text-emerald-500" />
                <span>Neuen Beschluss protokollieren</span>
              </h3>
              <button
                onClick={() => setShowNoteModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNoteSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Titel des Beschlusses / Notiz
                </label>
                <input
                  type="text"
                  required
                  placeholder="z.B. zeitsprung REST-API Limitierung auf 500 Calls/Std setzen"
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Kategorie
                  </label>
                  <select
                    value={newNoteCategory}
                    onChange={(e: any) => setNewNoteCategory(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Architektur">Architektur</option>
                    <option value="Compliance">Compliance</option>
                    <option value="Vertrieb">Vertrieb</option>
                    <option value="Economics">Economics</option>
                    <option value="Governance">Governance</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Priorität
                  </label>
                  <select
                    value={newNotePriority}
                    onChange={(e: any) => setNewNotePriority(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Kritisch">Kritisch</option>
                    <option value="Hoch">Hoch</option>
                    <option value="Normal">Normal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Inhalt & Begründung
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detaillierte Beschreibung der Entscheidung und technische / vertriebliche Konsequenzen..."
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Geltende Roadmap Phase
                  </label>
                  <input
                    type="text"
                    value={newNotePhase}
                    onChange={(e) => setNewNotePhase(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Erwartete Auswirkung
                  </label>
                  <input
                    type="text"
                    placeholder="z.B. Vermeidung von API-Sperren"
                    value={newNoteImpact}
                    onChange={(e) => setNewNoteImpact(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowNoteModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow uppercase tracking-wider"
                >
                  Beschluss Speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
