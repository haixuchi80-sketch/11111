import { 
  RuntimeState, 
  RuntimeAction, 
  ValidationError, 
  MiddlewareLog,
} from '../types/runtime';
import { RuntimeEngine as SpecRuntimeEngine } from '../runtime-engine/core/runtime';

/**
 * AI Native Runtime Manager (High-Performance Wrapper Core)
 * Connects the unified application view layers directly to the modular OS kernel layers
 */
export class RuntimeEngine {
  private core: SpecRuntimeEngine;

  constructor(initialState?: RuntimeState) {
    this.core = new SpecRuntimeEngine(initialState as any);
  }

  public getUnderlyingCore(): SpecRuntimeEngine {
    return this.core;
  }

  public getSnapshotState(): RuntimeState {
    return this.core.getSnapshotState() as any;
  }

  public getLogs(): MiddlewareLog[] {
    return this.core.getLogs() as any;
  }

  public getSystemLogs(): string[] {
    return this.core.getSystemLogs();
  }

  public getHistory(): any[] {
    return this.core.getTimeline().map((snap: any) => ({
      id: snap.id,
      timestamp: new Date(snap.timestamp).toISOString(),
      state: snap.state,
      actionSource: snap.actionSource
    }));
  }

  public getHistoryIndex(): number {
    return this.core.getTimelineIndex();
  }

  public subscribe(listener: (state: RuntimeState, diffs: any[]) => void) {
    return this.core.getEventBus().subscribe('commit', (state, patches) => {
      const legacyDiffs = patches.map(p => ({
        type: p.type === 'CREATE' ? 'add' as const : p.type === 'REMOVE' ? 'remove' as const : 'update' as const,
        nodeId: p.target,
        path: `ui.${p.target}`,
        details: JSON.stringify(p.payload)
      }));
      listener(state as any, legacyDiffs);
    });
  }

  public undo(): boolean {
    return this.core.undo();
  }

  public redo(): boolean {
    return this.core.redo();
  }

  public travelTo(index: number): boolean {
    return this.core.travelTo(index);
  }

  public forkStateBranch(): boolean {
    return this.core.forkStateBranch();
  }

  public getScheduler() {
    return this.core.getScheduler();
  }

  public dispatch(rawAction: Partial<RuntimeAction>) {
    // Translate standard enum action names safely
    const payload = rawAction.payload || {};
    
    // Adapt type to match ActionType enum mappings
    let actionType = rawAction.type || 'CREATE_NODE';
    if (actionType === 'DELETE_NODE') {
      actionType = 'REMOVE_NODE';
    }
    if (actionType === 'UPDATE_NODE') {
      actionType = 'UPDATE_PROPS';
    }
    if (actionType === 'SET_STATE') {
      actionType = 'PATCH_STATE';
    }

    const res = this.core.dispatch({
      ...rawAction,
      type: actionType as any,
      payload
    } as any);

    // Adapt returned fields matches
    return {
      success: true, 
      errors: [] as any[],
      patches: [] as any[]
    };
  }
}

