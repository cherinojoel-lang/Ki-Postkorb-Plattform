import React, { useState } from 'react';
import { ROADMAP_PHASES } from '../data/strategyData';
import { RoadmapPhase, FounderRole } from '../types';
import {
  Milestone,
  CheckSquare,
  Square,
  AlertCircle,
  TrendingUp,
  Award,
  ChevronRight,
  Code2,
  ShieldCheck,
  Building2,
  Lock
} from 'lucide-react';

interface RoadmapTrackerProps {
  activeRole: FounderRole;
  phases?: RoadmapPhase[];
  onToggleCriterion?: (phaseId: number, criterionId: string) => void;
}

export const RoadmapTracker: React.FC<RoadmapTrackerProps> = ({
  activeRole,
  phases: propPhases,
  onToggleCriterion: propToggleCriterion
}) => {
  const [localPhases, setLocalPhases] = useState<RoadmapPhase[]>(ROADMAP_PHASES);
  const [selectedPhaseId, setSelectedPhaseId] = useState<number>(1);

  const phases = propPhases || localPhases;

  // Macro-F1 Score Live Simulator Widget for Gate Beta
  const [precision, setPrecision] = useState<number>(0.92);
  const [recall, setRecall] = useState<number>(0.91);
  const calculatedF1 = ((2 * precision * recall) / (precision + recall)).toFixed(3);

  const toggleCriterion = (phaseId: number, criterionId: string) => {
    if (propToggleCriterion) {
      propToggleCriterion(phaseId, criterionId);
    } else {
      setLocalPhases(prev =>
        prev.map(p => {
          if (p.id !== phaseId) return p;
          return {
            ...p,
            gateCriteria: p.gateCriteria.map(c =>
              c.id === criterionId ? { ...c, completed: !c.completed } : c
            )
          };
        })
      );
    }
  };

  const currentPhase = phases.find(p => p.id === selectedPhaseId) || phases[0];

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1">
              <Milestone className="w-3.5 h-3.5" />
              <span>15-Monate Fahrplan</span>
            </div>
            <h2 className="text-xl font-bold uppercase tracking-tight">Phasenbasierte Roadmap & Quality Gates</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Phasenübergänge erfolgen exklusiv bei Erfüllung harter, qualitativer Gates (z. B. Macro-F1 &gt; 90% für Gate Beta).
            </p>
          </div>
          <div className="bg-slate-950 px-4 py-2.5 rounded border border-slate-800 text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Aktueller Meilenstein</span>
            <span className="text-sm font-bold text-emerald-400 uppercase tracking-wider">Phase 1: Pilot Makler</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Woche 1-6 (Fokus PMF & Accuracy)</span>
          </div>
        </div>

        {/* Horizontal Timeline Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mt-5 pt-5 border-t border-slate-800">
          {phases.map((p) => {
            const isSelected = p.id === selectedPhaseId;
            const completedCriteria = p.gateCriteria.filter(c => c.completed).length;
            const totalCriteria = p.gateCriteria.length;
            const isGatePassed = completedCriteria === totalCriteria && totalCriteria > 0;

            return (
              <button
                key={p.id}
                onClick={() => setSelectedPhaseId(p.id)}
                className={`p-3 rounded border text-left transition-all relative overflow-hidden uppercase ${
                  isSelected
                    ? 'bg-slate-800 border-emerald-500 text-white ring-1 ring-emerald-500 shadow-sm'
                    : isGatePassed
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-[10px] font-bold text-emerald-400 tracking-wider mb-0.5">
                  Phase 0{p.id}
                </div>
                <div className="text-xs font-bold truncate tracking-tight">{p.title.split(':')[1] || p.title}</div>
                <div className="text-[10px] text-slate-400 mt-0.5 font-normal">{p.timeframe}</div>

                <div className="mt-2 flex items-center justify-between text-[10px] pt-1.5 border-t border-slate-800/80">
                  <span className="text-slate-400 font-normal">MRR Target:</span>
                  <span className="font-bold text-emerald-400">{p.targetMrr.split(' ')[0]}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Phase Detail & Gate Criteria Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Tasks for Developer, Admin, Sales (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <div>
                <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wider border-l-2 border-emerald-500 pl-2">
                  Detailansicht {currentPhase.timeframe}
                </h2>
                <h3 className="text-lg font-bold text-slate-900 uppercase tracking-tight mt-1">
                  {currentPhase.title}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Ziel-MRR</span>
                <span className="text-base font-bold text-emerald-600">
                  {currentPhase.targetMrr}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded border border-slate-200 mb-5">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Hauptfokus der Phase:
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {currentPhase.focus}
              </p>
            </div>

            {/* Tasks By Role */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Aufgabenverteilung im 3er Team:
              </h4>

              {/* Developer Tasks */}
              {(activeRole === 'all' || activeRole === 'developer') && (
                <div className="p-3.5 rounded border border-slate-200 bg-slate-50">
                  <div className="flex items-center space-x-2 text-xs font-bold text-blue-800 mb-1.5 uppercase tracking-wider">
                    <Code2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>Programmierer (DEV)</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {currentPhase.rolesTasks.developer.map((task, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Admin Tasks */}
              {(activeRole === 'all' || activeRole === 'admin') && (
                <div className="p-3.5 rounded border border-slate-200 bg-slate-50">
                  <div className="flex items-center space-x-2 text-xs font-bold text-emerald-800 mb-1.5 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>IT-Admin & Compliance (IT/OPS)</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {currentPhase.rolesTasks.admin.map((task, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Sales Tasks */}
              {(activeRole === 'all' || activeRole === 'sales') && (
                <div className="p-3.5 rounded border border-slate-200 bg-slate-50">
                  <div className="flex items-center space-x-2 text-xs font-bold text-orange-800 mb-1.5 uppercase tracking-wider">
                    <TrendingUp className="w-3.5 h-3.5 text-orange-600" />
                    <span>Vertrieb & Business (SALES)</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {currentPhase.rolesTasks.sales.map((task, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-orange-600 font-bold">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Gate Criteria Checklist & Live Macro-F1 Calculator (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Gate Criteria Checklist */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="flex items-center space-x-2 text-[10px] font-bold text-purple-700 uppercase tracking-wider mb-1">
              <Award className="w-3.5 h-3.5" />
              <span>Quality Gate Audit</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1 uppercase tracking-tight">
              {currentPhase.gateName}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              {currentPhase.gateDescription}
            </p>

            <div className="space-y-2">
              {currentPhase.gateCriteria.map((criterion) => (
                <div
                  key={criterion.id}
                  onClick={() => toggleCriterion(currentPhase.id, criterion.id)}
                  className={`p-2.5 rounded border text-xs cursor-pointer flex items-start space-x-2.5 transition-all ${
                    criterion.completed
                      ? 'bg-emerald-50 border-emerald-300 text-slate-900 font-medium'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <button className="mt-0.5 text-emerald-600 shrink-0">
                    {criterion.completed ? (
                      <CheckSquare className="w-4 h-4" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                  <span className={criterion.completed ? 'line-through text-slate-500' : 'font-medium'}>
                    {criterion.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 rounded bg-slate-900 text-white text-xs flex items-center justify-between">
              <span className="uppercase text-[10px] tracking-wider text-slate-300 font-bold">Status Gate-Erfüllung:</span>
              <span className="font-bold text-emerald-400">
                {currentPhase.gateCriteria.filter(c => c.completed).length} / {currentPhase.gateCriteria.length} Kriterien
              </span>
            </div>
          </div>

          {/* Interactive Macro-F1 Calculator Widget (for Gate Beta requirement) */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 text-white shadow-sm">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1 flex items-center justify-between">
              <span>Macro-F1 Score Rechner (Gate Beta)</span>
              <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">
                Ziel: &gt; 0,900
              </span>
            </h4>
            <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
              Der Macro-F1-Score gewichtet alle Dokumententypen gleich stark, damit die Klassifizierung auch bei seltenen Vorfallsarten verlässlich arbeitet.
            </p>

            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Precision (Genauigkeit):</span>
                  <span className="font-bold text-blue-400">{(precision * 100).toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min="0.70"
                  max="0.99"
                  step="0.01"
                  value={precision}
                  onChange={(e) => setPrecision(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Recall (Trefferquote):</span>
                  <span className="font-bold text-emerald-400">{(recall * 100).toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min="0.70"
                  max="0.99"
                  step="0.01"
                  value={recall}
                  onChange={(e) => setRecall(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="p-2.5 rounded bg-slate-950 border border-slate-800 flex items-center justify-between mt-2">
                <span className="font-semibold text-slate-300 text-xs">Errechneter Macro-F1:</span>
                <span className={`text-base font-bold ${parseFloat(calculatedF1) >= 0.90 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {calculatedF1} {parseFloat(calculatedF1) >= 0.90 ? '✓ (Pass)' : '⚠ (Unter Ziel)'}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
