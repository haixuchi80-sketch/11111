/**
 * Schema AST Configuration Types
 */
export interface RuntimeNode {
  id: string;
  type: string;
  props: Record<string, any>;
  bindings?: Record<string, string>; // e.g. "props.title" -> "cache.bakeryName"
  events?: Record<string, string>;   // e.g. "onClick" -> "TRIGGER_PLUGIN:AIBusinessAudit"
  children?: RuntimeNode[];
}

export interface UISchema {
  nodes: RuntimeNode[];
}

export type DiffType = 'CREATE' | 'REMOVE' | 'UPDATE';

export interface DiffOperation {
  type: DiffType;
  target: string; // Target Node ID
  payload?: any;
}
