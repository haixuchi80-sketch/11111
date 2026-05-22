export * from './action';
export * from './schema';
export * from './state';
export * from './cognition';
export * from './origin';
export * from './transcendence';
export * from './civilization';
export * from './absolute';
export * from './existence';
export * from './infinite-consciousness';
export * from './genesis';
export * from './autonomous-intelligence';
export * from './infinite-autonomous';
export * from './meta-existence';
export * from './universal-origin';
export * from './absolute-singularity';
export * from './meta-reality';

/**
 * Common validation and middleware error logs
 */
export interface ValidationError {
  severity: 'error' | 'warning';
  message: string;
  code: string;
  targetId?: string;
  nodeId?: string;
}

export interface MiddlewareLog {
  timestamp: number;
  actionId: string;
  actionType: string;
  source: string;
  status: 'passed' | 'blocked' | 'modified';
  reason?: string;
  error?: string;
}

export interface RuntimeSnapshot {
  id: string;
  timestamp: number;
  state: any;
  actionSource?: any;
  metaInfo?: string;
}

export interface EffectTrigger {
  id: string;
  type: string;
  payload: Record<string, any>;
  status: 'pending' | 'executing' | 'completed' | 'failed';
}
