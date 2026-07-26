export type FounderRole = 'all' | 'developer' | 'admin' | 'sales';

export interface RoleConfig {
  id: FounderRole;
  name: string;
  title: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
  avatarIcon: string;
  focusArea: string;
  topPriority7Days: string[];
}

export interface RoadmapPhase {
  id: number;
  title: string;
  timeframe: string;
  targetMrr: string;
  focus: string;
  rolesTasks: {
    developer: string[];
    admin: string[];
    sales: string[];
  };
  gateName: string;
  gateDescription: string;
  gateCriteria: { id: string; text: string; completed: boolean }[];
}

export interface KanbanCard {
  id: string;
  title: string;
  role: 'developer' | 'admin' | 'sales';
  goal: string;
  nextStep: string;
  visibleFor: string;
  dependencies: string;
  status: 'backlog' | 'in_progress' | 'blocked' | 'done';
  blockedHours?: number;
  updatedAt: string;
  handoffNotes?: string;
}

export interface PipelineDocument {
  id: string;
  title: string;
  sender: string;
  docType: string;
  receivedDate: string;
  rawText: string;
  extractedData: {
    contractNumber?: string;
    insurer?: string;
    customerName?: string;
    amount?: string;
    dueDate?: string;
    topic?: string;
  };
  confidence: number;
  matchedCustomer: string;
  suggestedAction: string;
  status: 'ingested' | 'analyzed' | 'matched' | 'drafted' | 'review_needed' | 'approved';
  isFrist: boolean;
  manualProcessingMinutesSaved: number;
}

export interface MultiplierNet {
  name: string;
  category: 'Maklerpool' | 'Genossenschaft' | 'Kanzleiverbund';
  partners: string;
  revenue: string;
  strategicValue: string;
  focusPhase: string;
}

export interface ComplianceRule {
  id: string;
  title: string;
  paragraph: string;
  requirement: string;
  technicalImplementation: string;
  status: 'essential' | 'phase1' | 'phase4';
}
