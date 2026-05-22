import { RuntimeAction } from './action';
import { RuntimeNode } from './schema';

/**
 * State Tree Type Specifications
 */
export interface Goal {
  id: string;
  description: string;
  status: 'active' | 'achieved' | 'archived';
  weight: number;
}

export interface Intent {
  id: string;
  phrase: string;
  confidence: number;
  detectedAt: number;
}

export interface SessionMemory {
  id: string;
  startTime: number;
  interactionCount: number;
  satisfactionEstimate: number;
}

export interface RuntimeMemory {
  goals: Goal[];
  intents: Intent[];
  sessions: SessionMemory[];
  objective: string;
  conceptualDirectives: string[];
}

export interface SessionState {
  sessionId: string;
  actionsCounter: number;
  errorCount: number;
  lastActiveTime: number;
  featuresEnabled: Record<string, boolean>;
}

export interface RuntimeCache {
  bakeryName: string;
  demandMetric: string;
  lastCalculatedRevenue: number;
  auditedCompliance: boolean;
}

export interface RuntimeState {
  ui: RuntimeNode[];
  memory: RuntimeMemory;
  session: SessionState;
  cache: RuntimeCache;
  history: RuntimeAction[];
}

export interface StatePatch {
  op: 'set' | 'append' | 'remove';
  path: string; // dot-notation path like "cache.bakeryName"
  value?: any;
}
