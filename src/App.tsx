import React, { useState } from 'react';
import { FounderRole } from './types';
import { Navbar } from './components/Navbar';
import { ExecutiveOverview } from './components/ExecutiveOverview';
import { RoleCockpit } from './components/RoleCockpit';
import { PipelineSimulator } from './components/PipelineSimulator';
import { RoadmapTracker } from './components/RoadmapTracker';
import { UnitEconomicsCalc } from './components/UnitEconomicsCalc';
import { KanbanBoard } from './components/KanbanBoard';
import { ComplianceGuide } from './components/ComplianceGuide';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { TeamChatNotes } from './components/TeamChatNotes';
import { AiHelpAssistantModal } from './components/AiHelpAssistantModal';
import { Sparkles, Bot } from 'lucide-react';

export default function App() {
  const [activeRole, setActiveRole] = useState<FounderRole>('all');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAiHelpOpen, setIsAiHelpOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans antialiased selection:bg-emerald-500 selection:text-white flex flex-col relative">
      {/* Top Header Navigation */}
      <Navbar
        activeRole={activeRole}
        onSelectRole={setActiveRole}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenAiHelp={() => setIsAiHelpOpen(true)}
      />

      {/* Search Query Filter Notice */}
      {searchQuery && (
        <div className="bg-emerald-950 border-b border-emerald-800 px-4 py-2 text-xs text-emerald-200">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <span className="font-medium">
              Suche aktiv nach: <strong className="text-white">"{searchQuery}"</strong>
            </span>
            <button
              onClick={() => setSearchQuery('')}
              className="text-emerald-400 hover:text-white underline font-semibold uppercase text-[10px] tracking-wider"
            >
              Suche zurücksetzen
            </button>
          </div>
        </div>
      )}

      {/* Main Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Role Specific Spotlight Banner if single role selected */}
        {activeRole !== 'all' && (
          <div className="bg-slate-900 border-l-4 border-emerald-500 rounded-lg p-3.5 flex items-center justify-between text-xs text-white shadow-sm">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-300">
                Gefilterte Ansicht für Governance-Rolle: <strong className="text-emerald-400 font-bold uppercase tracking-wider">{activeRole}</strong>
              </span>
            </div>
            <button
              onClick={() => setActiveRole('all')}
              className="text-slate-400 hover:text-white underline font-semibold text-[11px]"
            >
              Alle Ansichten einblenden
            </button>
          </div>
        )}

        {/* Dedicated Role Cockpit Overview */}
        {activeRole !== 'all' && (
          <RoleCockpit roleId={activeRole} onNavigateTab={setActiveTab} />
        )}

        {/* Main Tab Content Routing */}
        {activeTab === 'overview' && (
          <ExecutiveOverview
            activeRole={activeRole}
            onSelectRole={setActiveRole}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'pipeline' && <PipelineSimulator />}

        {activeTab === 'roadmap' && <RoadmapTracker activeRole={activeRole} />}

        {activeTab === 'economics' && <UnitEconomicsCalc />}

        {activeTab === 'kanban' && <KanbanBoard activeRole={activeRole} />}

        {activeTab === 'chat' && <TeamChatNotes activeRole={activeRole} />}

        {activeTab === 'compliance' && <ComplianceGuide />}

        {activeTab === 'comparison' && <ComparisonMatrix />}
      </main>

      {/* Floating AI Support Assistant Button */}
      <button
        onClick={() => setIsAiHelpOpen(true)}
        className="fixed bottom-5 right-5 z-40 px-4 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl shadow-2xl border-2 border-purple-400 flex items-center space-x-2 transition-all hover:scale-105 group"
      >
        <span className="p-1 bg-purple-800 rounded-lg group-hover:rotate-12 transition-transform">
          <Bot className="w-5 h-5 text-purple-200" />
        </span>
        <div className="text-left">
          <p className="text-[10px] text-purple-200 uppercase tracking-widest font-bold leading-none">KI Hilfs-Tool</p>
          <p className="text-xs font-extrabold text-white leading-tight">Frage stellen</p>
        </div>
      </button>

      {/* AI Assistant Modal */}
      <AiHelpAssistantModal
        isOpen={isAiHelpOpen}
        onClose={() => setIsAiHelpOpen(false)}
      />

      {/* Bottom Warning / Status Bar (Professional Polish Theme Footer) */}
      <footer className="bg-slate-900 border-t-2 border-slate-800 text-white px-4 sm:px-8 py-4 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
              <p className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">Systeme: Online (AWS eu-central-1)</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-400"></div>
              <p className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">Database: PostgreSQL + pgvector Synced</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">
              Vertraulicher Strategie-Entwurf • V 1.0.2 • DSGVO & § 203 StGB Ready
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
