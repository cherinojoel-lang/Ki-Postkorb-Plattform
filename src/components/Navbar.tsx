import React from 'react';
import { FounderRole } from '../types';
import { FOUNDER_ROLES } from '../data/strategyData';
import {
  Code2,
  ShieldCheck,
  TrendingUp,
  Users,
  LayoutDashboard,
  Milestone,
  FileCheck2,
  Calculator,
  Kanban,
  FileText,
  Scale,
  Sparkles,
  MessagesSquare
} from 'lucide-react';

interface NavbarProps {
  activeRole: FounderRole;
  onSelectRole: (role: FounderRole) => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenAiHelp?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeRole,
  onSelectRole,
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  onOpenAiHelp
}) => {
  const tabs = [
    { id: 'overview', label: 'Executive Strategy', icon: LayoutDashboard },
    { id: 'roadmap', label: '90-Tage Roadmap & Gates', icon: Milestone },
    { id: 'pipeline', label: 'KI-Postkorb Pipeline Simulator', icon: FileCheck2 },
    { id: 'economics', label: 'Unit Economics & Runway', icon: Calculator },
    { id: 'kanban', label: 'Team Governance Kanban', icon: Kanban },
    { id: 'chat', label: 'Team-Chat & Notizen', icon: MessagesSquare },
    { id: 'compliance', label: 'DSGVO & § 203 StGB', icon: Scale },
    { id: 'comparison', label: 'Markt- & Tech-Vergleich', icon: FileText },
  ];

  const getRoleIcon = (roleId: string) => {
    switch (roleId) {
      case 'developer': return Code2;
      case 'admin': return ShieldCheck;
      case 'sales': return TrendingUp;
      default: return Users;
    }
  };

  return (
    <header className="bg-slate-900 text-white border-b-4 border-emerald-500 sticky top-0 z-50 shadow-xl">
      {/* Top Banner / Title Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-slate-800 rounded-lg border border-slate-700 text-emerald-400 shadow-sm">
              <Sparkles className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight uppercase">
                KI-Postkorb-Plattform <span className="font-light text-slate-400">| Umsetzungsstrategie</span>
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Team-Fokus: 3 Personen • Markt-Vertikal: Versicherungsmakler (DE)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* AI Help Assistant Button */}
            {onOpenAiHelp && (
              <button
                onClick={onOpenAiHelp}
                className="px-3.5 py-1.5 bg-purple-900/90 hover:bg-purple-800 border border-purple-600/80 text-purple-200 rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-md transition-all animate-pulse"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                <span>KI Hilfs-Tool</span>
              </button>
            )}

            {/* Status Pill */}
            <div className="hidden xl:block text-right px-3.5 py-1.5 bg-slate-800/90 rounded border border-slate-700">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Aktueller Status</p>
              <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Phase 1: Pilotierung</p>
            </div>

            {/* Role Switcher */}
            <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700/80 overflow-x-auto">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2.5 hidden lg:inline">Governance:</span>
              
              <button
                onClick={() => onSelectRole('all')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeRole === 'all'
                    ? 'bg-slate-700 text-white shadow-sm ring-1 ring-slate-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Gesamt</span>
              </button>

              {FOUNDER_ROLES.map((role) => {
                const Icon = getRoleIcon(role.id);
                const isActive = activeRole === role.id;
                
                let activeColorClass = 'bg-blue-600 text-white';
                if (role.id === 'admin') activeColorClass = 'bg-emerald-600 text-white';
                if (role.id === 'sales') activeColorClass = 'bg-orange-600 text-white';

                return (
                  <button
                    key={role.id}
                    onClick={() => onSelectRole(role.id)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
                      isActive
                        ? `${activeColorClass} shadow-sm`
                        : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{role.id === 'developer' ? 'DEV' : role.id === 'admin' ? 'IT / OPS' : 'SALES'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Founder Status Badges Bar (Chat-basierte Arbeitsstati) */}
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center space-x-1.5 text-slate-400 font-bold uppercase text-[10px] tracking-wider mr-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Gründer Status (Chat Sync):</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Fabrice Hötzel (Sales) Status Badge */}
            <div className="flex items-center space-x-2 px-2.5 py-1 bg-slate-950 border border-amber-500/40 rounded-md">
              <span className="font-bold text-slate-200">Fabrice Hötzel</span>
              <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded">
                M365 & Orga
              </span>
              <span className="text-slate-400 text-[10px] hidden sm:inline">• Tenant & Revolut Pocket ready</span>
            </div>

            {/* Developer Status Badge */}
            <div className="flex items-center space-x-2 px-2.5 py-1 bg-slate-950 border border-blue-500/40 rounded-md">
              <span className="font-bold text-slate-200">Entwickler (DEV)</span>
              <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded">
                Entwicklung
              </span>
              <span className="text-slate-400 text-[10px] hidden sm:inline">• pgvector 96,4% Acc</span>
            </div>

            {/* IT-Admin & Compliance Status Badge */}
            <div className="flex items-center space-x-2 px-2.5 py-1 bg-slate-950 border border-emerald-500/40 rounded-md">
              <span className="font-bold text-slate-200">IT-Admin & Compliance</span>
              <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded">
                Compliance
              </span>
              <span className="text-slate-400 text-[10px] hidden sm:inline">• AWS ZDR § 203 StGB</span>
            </div>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="mt-3.5 relative">
          <input
            type="text"
            placeholder="Suche nach Themen (z. B. BiPRO, zeitsprung, Macro-F1, § 203 StGB, VEMA, AWS ZDR, Pricing)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-700 rounded-lg py-2 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-sans"
          />
          <div className="absolute left-3 top-2.5 text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-2 text-xs text-slate-400 hover:text-white uppercase font-bold"
            >
              Löschen
            </button>
          )}
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="border-t border-slate-800 bg-slate-950/90 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 py-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-semibold rounded whitespace-nowrap transition-all uppercase tracking-wider ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
