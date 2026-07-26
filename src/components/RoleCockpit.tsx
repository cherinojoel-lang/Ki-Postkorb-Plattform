import React from 'react';
import { FOUNDER_ROLES } from '../data/strategyData';
import { FounderRole } from '../types';
import {
  Code2,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Layers,
  Cpu,
  Lock,
  Target
} from 'lucide-react';

interface RoleCockpitProps {
  roleId: FounderRole;
  onNavigateTab: (tab: string) => void;
}

export const RoleCockpit: React.FC<RoleCockpitProps> = ({ roleId, onNavigateTab }) => {
  const role = FOUNDER_ROLES.find(r => r.id === roleId) || FOUNDER_ROLES[0];

  let themeHeader = 'from-blue-900 to-slate-900 border-blue-800';
  let badgeColor = 'bg-blue-500/20 text-blue-300 border-blue-400/30';
  let iconComponent = <Code2 className="w-6 h-6 text-blue-400" />;

  if (role.id === 'admin') {
    themeHeader = 'from-emerald-900 to-slate-900 border-emerald-800';
    badgeColor = 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30';
    iconComponent = <ShieldCheck className="w-6 h-6 text-emerald-400" />;
  }

  if (role.id === 'sales') {
    themeHeader = 'from-amber-900 to-slate-900 border-amber-800';
    badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-400/30';
    iconComponent = <TrendingUp className="w-6 h-6 text-amber-400" />;
  }

  return (
    <div className="space-y-8">
      {/* Role Banner */}
      <div className={`bg-gradient-to-r ${themeHeader} border rounded-2xl p-6 text-white shadow-xl`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-700 shadow">
              {iconComponent}
            </div>
            <div>
              <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border mb-1 ${badgeColor}`}>
                {role.name}
              </span>
              <h2 className="text-xl font-bold">{role.title}</h2>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('kanban')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl text-xs font-bold flex items-center space-x-2 transition-all self-start md:self-auto"
          >
            <span>Aufgaben im Kanban Board ansehen</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10 text-xs text-slate-300 leading-relaxed">
          <strong>Schwerpunkt & Stack:</strong> {role.focusArea}
        </div>
      </div>

      {/* 7-Day Actions & Handoff Protocols */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center space-x-2">
            <Target className="w-5 h-5 text-blue-600" />
            <span>Deine Top 7-Tage Prioritäten</span>
          </h3>

          <div className="space-y-3">
            {role.topPriority7Days.map((prio, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-start space-x-3 text-xs"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span className="font-medium text-slate-800 dark:text-slate-200">{prio}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>Asymmetrisches Co-Working & Handoff Protokoll</span>
          </h3>

          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <p className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <strong className="text-slate-900 dark:text-white">Schlüsselpersonenrisiko minimieren:</strong> Jede Kanban-Karte in Bearbeitung muss so dokumentiert sein, dass ein anderes Teammitglied die Aufgabe innerhalb von 5 Minuten allein fortführen kann.
            </p>

            <p className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <strong className="text-slate-900 dark:text-white">Meeting-Raster:</strong> Täglich max. 5 Min Text-Update im Chat (Erledigt, Geplant, Blocker). Wöchentlich max. 30 Min synchroner Board-Sync. Statusberichte im Sync sind verboten; das Board ist die Single Source of Truth.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
