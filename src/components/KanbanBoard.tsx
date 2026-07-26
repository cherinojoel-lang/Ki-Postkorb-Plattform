import React, { useState } from 'react';
import { INITIAL_KANBAN_CARDS, FOUNDER_ROLES } from '../data/strategyData';
import { KanbanCard, FounderRole } from '../types';
import {
  Kanban,
  Plus,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Code2,
  ShieldCheck,
  TrendingUp,
  FileText,
  User,
  ArrowRight,
  ChevronDown
} from 'lucide-react';

interface KanbanBoardProps {
  activeRole: FounderRole;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ activeRole }) => {
  const [cards, setCards] = useState<KanbanCard[]>(INITIAL_KANBAN_CARDS);
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<FounderRole>(activeRole);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New card form state
  const [newTitle, setNewTitle] = useState('');
  const [newRole, setNewRole] = useState<'developer' | 'admin' | 'sales'>('developer');
  const [newGoal, setNewGoal] = useState('');
  const [newNextStep, setNewNextStep] = useState('');
  const [newVisibleFor, setNewVisibleFor] = useState('Alle Teammitglieder');
  const [newDependencies, setNewDependencies] = useState('Keine');

  const filteredCards = cards.filter(card => {
    if (selectedRoleFilter === 'all') return true;
    return card.role === selectedRoleFilter;
  });

  const columns: { id: 'backlog' | 'in_progress' | 'blocked' | 'done'; title: string; color: string }[] = [
    { id: 'backlog', title: 'Backlog', color: 'border-slate-300 bg-slate-50' },
    { id: 'in_progress', title: 'In Bearbeitung', color: 'border-blue-500 bg-slate-50' },
    { id: 'blocked', title: 'Blockiert (>48h Eskalation)', color: 'border-red-500 bg-slate-50' },
    { id: 'done', title: 'Fertig (mit Doku)', color: 'border-emerald-500 bg-slate-50' }
  ];

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const card: KanbanCard = {
      id: `card-${Date.now()}`,
      title: newTitle,
      role: newRole,
      goal: newGoal,
      nextStep: newNextStep,
      visibleFor: newVisibleFor,
      dependencies: newDependencies,
      status: 'in_progress',
      updatedAt: 'Gerade eben'
    };

    setCards(prev => [card, ...prev]);
    setShowAddModal(false);
    setNewTitle('');
    setNewGoal('');
    setNewNextStep('');
  };

  const moveCardStatus = (cardId: string, newStatus: 'backlog' | 'in_progress' | 'blocked' | 'done') => {
    setCards(prev =>
      prev.map(c => (c.id === cardId ? { ...c, status: newStatus, updatedAt: 'Gerade eben' } : c))
    );
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'developer':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 uppercase tracking-wider">DEV</span>;
      case 'admin':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 uppercase tracking-wider">IT/OPS</span>;
      case 'sales':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-800 uppercase tracking-wider">SALES</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner & Filter */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1">
              <Kanban className="w-3.5 h-3.5" />
              <span>Governance Protokoll</span>
            </div>
            <h2 className="text-xl font-bold uppercase tracking-tight">5-Feld Kanban Board für das Gründerteam</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Jede Karte vereinbart verbindlich: Ziel, Nächsten Schritt, Sichtbarkeit, Abhängigkeiten & Rollen-Farbcode. 
              Keine Karte verbleibt ohne Führungseingriff länger als 48h im Status "Blockiert".
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Neue 5-Feld Karte</span>
            </button>
          </div>
        </div>

        {/* Role Filter Buttons */}
        <div className="flex items-center space-x-2 mt-5 pt-4 border-t border-slate-800 overflow-x-auto">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rolle:</span>
          <button
            onClick={() => setSelectedRoleFilter('all')}
            className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
              selectedRoleFilter === 'all'
                ? 'bg-slate-800 text-emerald-400 border border-slate-700'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Alle ({cards.length})
          </button>
          <button
            onClick={() => setSelectedRoleFilter('developer')}
            className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
              selectedRoleFilter === 'developer'
                ? 'bg-blue-900 text-blue-200 border border-blue-700'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Programmierer ({cards.filter(c => c.role === 'developer').length})
          </button>
          <button
            onClick={() => setSelectedRoleFilter('admin')}
            className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
              selectedRoleFilter === 'admin'
                ? 'bg-emerald-900 text-emerald-200 border border-emerald-700'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            IT-Admin ({cards.filter(c => c.role === 'admin').length})
          </button>
          <button
            onClick={() => setSelectedRoleFilter('sales')}
            className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
              selectedRoleFilter === 'sales'
                ? 'bg-orange-900 text-orange-200 border border-orange-700'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Vertrieb ({cards.filter(c => c.role === 'sales').length})
          </button>
        </div>
      </div>

      {/* 4 Column Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col) => {
          const colCards = filteredCards.filter(c => c.status === col.id);

          return (
            <div
              key={col.id}
              className={`rounded-lg border-t-2 ${col.color} border border-slate-200 p-3 flex flex-col justify-between min-h-[480px]`}
            >
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-3">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center space-x-1.5">
                    {col.id === 'blocked' && <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
                    <span>{col.title}</span>
                  </h3>
                  <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                    {colCards.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colCards.map((card) => (
                    <div
                      key={card.id}
                      className="bg-white border border-slate-200 rounded p-3 shadow-sm space-y-2 relative group hover:border-slate-400 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        {getRoleBadge(card.role)}
                        <span className="text-[10px] text-slate-400 font-mono">{card.updatedAt}</span>
                      </div>

                      <h4 className="font-bold text-xs text-slate-900 uppercase tracking-tight">
                        {card.title}
                      </h4>

                      {/* 5 Field Details */}
                      <div className="text-[11px] space-y-1.5 bg-slate-50 p-2.5 rounded border border-slate-200">
                        <div>
                          <span className="text-slate-400 font-semibold block text-[10px] uppercase tracking-wider">1. Ziel:</span>
                          <span className="text-slate-800">{card.goal}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-semibold block text-[10px] uppercase tracking-wider">2. Nächster Schritt:</span>
                          <span className="text-slate-900 font-medium">{card.nextStep}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1 text-[10px] pt-1 border-t border-slate-200">
                          <div>
                            <span className="text-slate-400">Sichtbar:</span>{' '}
                            <span className="text-slate-800 font-medium">{card.visibleFor}</span>
                          </div>
                          <div>
                            <span className="text-slate-400">Abhängig:</span>{' '}
                            <span className="text-amber-700 font-medium">{card.dependencies}</span>
                          </div>
                        </div>
                      </div>

                      {card.handoffNotes && (
                        <div className="text-[10px] bg-slate-100 p-2 rounded text-slate-800 border border-slate-200 font-mono">
                          <strong>Handoff:</strong> {card.handoffNotes}
                        </div>
                      )}

                      {/* Move Status Action Bar */}
                      <div className="flex items-center justify-between pt-1.5 text-[10px] border-t border-slate-100">
                        <span className="text-slate-400 uppercase font-bold text-[9px]">Status:</span>
                        <div className="flex space-x-1">
                          {col.id !== 'in_progress' && (
                            <button
                              onClick={() => moveCardStatus(card.id, 'in_progress')}
                              className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-bold hover:bg-slate-200 border border-slate-200"
                            >
                              In Arbeit
                            </button>
                          )}
                          {col.id !== 'blocked' && (
                            <button
                              onClick={() => moveCardStatus(card.id, 'blocked')}
                              className="px-1.5 py-0.5 rounded bg-red-50 text-red-700 font-bold hover:bg-red-100 border border-red-200"
                            >
                              Block
                            </button>
                          )}
                          {col.id !== 'done' && (
                            <button
                              onClick={() => moveCardStatus(card.id, 'done')}
                              className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 border border-emerald-200"
                            >
                              Done
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add New Card Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-lg max-w-lg w-full p-6 shadow-xl space-y-4 font-sans">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-bold text-slate-900 text-base uppercase tracking-tight">
                Neue 5-Feld Karte erstellen
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-900 text-xs font-bold uppercase"
              >
                ✕ Schließen
              </button>
            </div>

            <form onSubmit={handleAddCard} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-bold uppercase tracking-wider text-[10px] mb-1">Kartentitel:</label>
                <input
                  type="text"
                  required
                  placeholder="z. B. zeitsprung BiPRO API Integration"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2 rounded border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold uppercase tracking-wider text-[10px] mb-1">Verantwortliche Rolle:</label>
                <select
                  value={newRole}
                  onChange={(e: any) => setNewRole(e.target.value)}
                  className="w-full p-2 rounded border border-slate-200 bg-slate-50 text-slate-900"
                >
                  <option value="developer">Programmierer (Blau)</option>
                  <option value="admin">IT-Admin & Compliance (Grün)</option>
                  <option value="sales">Vertrieb & Business (Orange)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-bold uppercase tracking-wider text-[10px] mb-1">Feld 1: Ziel (Goal):</label>
                <input
                  type="text"
                  required
                  placeholder="Was soll erreicht werden?"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  className="w-full p-2 rounded border border-slate-200 bg-slate-50 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold uppercase tracking-wider text-[10px] mb-1">Feld 2: Nächster konkreter Schritt:</label>
                <input
                  type="text"
                  required
                  placeholder="Was ist die nächste Handlung?"
                  value={newNextStep}
                  onChange={(e) => setNewNextStep(e.target.value)}
                  className="w-full p-2 rounded border border-slate-200 bg-slate-50 text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-bold uppercase tracking-wider text-[10px] mb-1">Feld 3: Sichtbar für:</label>
                  <input
                    type="text"
                    value={newVisibleFor}
                    onChange={(e) => setNewVisibleFor(e.target.value)}
                    className="w-full p-2 rounded border border-slate-200 bg-slate-50 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-bold uppercase tracking-wider text-[10px] mb-1">Feld 4: Abhängigkeiten:</label>
                  <input
                    type="text"
                    value={newDependencies}
                    onChange={(e) => setNewDependencies(e.target.value)}
                    className="w-full p-2 rounded border border-slate-200 bg-slate-50 text-slate-900"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded font-bold uppercase text-xs hover:bg-slate-200"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded font-bold uppercase text-xs shadow-sm"
                >
                  Karte Erstellen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
