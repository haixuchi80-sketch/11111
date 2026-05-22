/**
 * Action Type Specifications
 */
export enum ActionType {
  CREATE_NODE = 'CREATE_NODE',
  REMOVE_NODE = 'REMOVE_NODE',
  UPDATE_PROPS = 'UPDATE_PROPS',
  PATCH_STATE = 'PATCH_STATE',
  RUN_EFFECT = 'RUN_EFFECT',
  COMMIT_SCHEMA = 'COMMIT_SCHEMA',
  CREATE_MEMORY = 'CREATE_MEMORY',
  REPLAY_ACTION = 'REPLAY_ACTION',
  TRIGGER_PLUGIN = 'TRIGGER_PLUGIN'
}

export type ActionSource = 'ai' | 'user' | 'system';

export interface ActionMeta {
  reasoning?: string;
  priority?: 'critical' | 'normal' | 'low';
  deferredMs?: number;
  requireConfirmation?: boolean;
}

export interface RuntimeAction {
  id: string;
  type: ActionType;
  payload: any;
  source: ActionSource;
  timestamp: number;
  meta?: ActionMeta;
}
