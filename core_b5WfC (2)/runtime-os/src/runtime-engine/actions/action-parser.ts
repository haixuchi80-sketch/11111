import { RuntimeAction, ActionType, ActionSource } from '../types/action';

/**
 * Normalises raw payloads into complete structured Runtime Actions
 */
export class ActionParser {
  
  public static parse(raw: Partial<RuntimeAction>): RuntimeAction {
    const defaultType = ActionType.CREATE_NODE;
    const resolvedType = (raw.type && Object.values(ActionType).includes(raw.type as any)) 
      ? (raw.type as ActionType) 
      : defaultType;

    return {
      id: raw.id || "act_" + Math.random().toString(36).substring(2, 8) + "_" + Date.now().toString().substring(10),
      type: resolvedType,
      payload: raw.payload || {},
      source: raw.source || 'user' as ActionSource,
      timestamp: raw.timestamp || Date.now(),
      meta: raw.meta || {
        priority: 'normal',
        reasoning: 'Operational update transaction parsed'
      }
    };
  }
}
