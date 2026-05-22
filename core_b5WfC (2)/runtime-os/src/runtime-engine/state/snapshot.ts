import { RuntimeState } from '../types/state';
import { RuntimeAction } from '../types/action';
import { RuntimeSnapshot } from '../types/runtime';

/**
 * Snapshot utility generating immutable snapshots
 */
export class SnapshotManager {
  public static create(state: RuntimeState, triggerAction?: RuntimeAction, info?: string): RuntimeSnapshot {
    return {
      id: "snapshot_" + Math.random().toString(36).substring(2, 7) + "_" + Date.now().toString().substring(8),
      timestamp: Date.now(),
      state: JSON.parse(JSON.stringify(state)),
      actionSource: triggerAction ? JSON.parse(JSON.stringify(triggerAction)) : undefined,
      metaInfo: info || "Runtime system commit state check"
    };
  }
}
