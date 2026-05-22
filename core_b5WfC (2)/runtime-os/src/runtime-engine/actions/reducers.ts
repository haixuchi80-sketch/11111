import { RuntimeState } from '../types/state';
import { RuntimeAction, ActionType } from '../types/action';
import { SchemaEngine } from '../schema/schema-engine';
import { StatePatchEngine } from '../state/patch';
import { INITIAL_STATE_PRESET } from '../state/state-store';
import { MemoryEngine } from '../state/memory';

/**
 * Core Orchestrated Pure Reducer Routings
 * Performs state transitions immutably.
 */
export class ActionReducer {
  
  public static reduce(state: RuntimeState, action: RuntimeAction): RuntimeState {
    const cloned = JSON.parse(JSON.stringify(state));

    switch (action.type) {
      case ActionType.CREATE_NODE: {
        const parentId = action.payload?.parentId;
        const info = action.payload?.node;
        if (!info) throw new Error("CREATE_NODE payload requires node definition object.");

        const node = {
          id: info.id || "node_" + Math.random().toString(36).substring(2, 6),
          type: info.type || "text",
          props: info.props || {},
          bindings: info.bindings,
          events: info.events,
          children: info.children || []
        };

        const success = SchemaEngine.insertNode(cloned.ui, parentId, node, action.payload?.position);
        if (!success) throw new Error(`Referential Error: Parent coordinate [${parentId}] omitted inside active structure.`);
        break;
      }

      case ActionType.REMOVE_NODE: {
        const targetId = action.payload?.nodeId || action.payload?.target;
        if (!targetId) throw new Error("REMOVE_NODE requires Target ID to delete.");

        const success = SchemaEngine.deleteNode(cloned.ui, targetId);
        if (!success) throw new Error(`Target match node [${targetId}] missing from the layout.`);
        break;
      }

      case ActionType.UPDATE_PROPS: {
        const targetId = action.payload?.nodeId || action.payload?.target;
        const updates = action.payload?.updates;
        if (!targetId || !updates) throw new Error("UPDATE_PROPS requires params: target / updates.");

        const success = SchemaEngine.updateNode(cloned.ui, targetId, updates);
        if (!success) throw new Error(`Update query target node [${targetId}] missing.`);
        break;
      }

      case ActionType.PATCH_STATE: {
        const path = action.payload?.statePath;
        const value = action.payload?.value;
        if (!path) throw new Error("PATCH_STATE requires target variable path.");

        const patchedState = StatePatchEngine.apply(cloned, { op: 'set', path, value });
        return patchedState;
      }

      case ActionType.CREATE_MEMORY: {
        const goalVal = action.payload?.objective || action.payload?.value;
        if (goalVal) {
          cloned.memory = MemoryEngine.syncGoal(cloned.memory, goalVal, 'active');
        }
        break;
      }

      case ActionType.COMMIT_SCHEMA: {
        const list = action.payload?.schema;
        if (list && Array.isArray(list)) {
          cloned.ui = JSON.parse(JSON.stringify(list));
        }
        break;
      }

      case ActionType.REPLAY_ACTION: {
        // Automatically managed by snapshots loader
        break;
      }

      case ActionType.TRIGGER_PLUGIN: {
        // Plug-in listeners can hook into this type independently
        break;
      }

      default:
        // Attempt resetting to initial baseline store values
        if (action.type.toString() === 'RESET_DESKTOP') {
          return JSON.parse(JSON.stringify(INITIAL_STATE_PRESET));
        }
        break;
    }

    return cloned;
  }
}
