import { RuntimeState, RuntimeSnapshot, RuntimeAction } from '../types/runtime';

/**
 * Replay & Time Travel Engine
 * Restores and forks states deterministically
 */
export class RuntimeReplayEngine {
  private snapshots: RuntimeSnapshot[] = [];
  private pointer: number = -1;

  /**
   * Serializes a structural point-in-time state snapshot
   */
  public pushSnapshot(state: RuntimeState, cause?: RuntimeAction, description?: string) {
    // If traveling back and a fork occurs, truncate any divergent history
    if (this.pointer < this.snapshots.length - 1) {
      this.snapshots = this.snapshots.slice(0, this.pointer + 1);
    }

    const snapshot: RuntimeSnapshot = {
      id: "snap_fork_" + Math.random().toString(36).substring(2, 7) + "_" + Date.now().toString().substring(8),
      timestamp: Date.now(),
      state: JSON.parse(JSON.stringify(state)),
      actionSource: cause ? JSON.parse(JSON.stringify(cause)) : undefined,
      metaInfo: description || "Discrete AST commit checkpoint"
    };

    this.snapshots.push(snapshot);
    this.pointer = this.snapshots.length - 1;
  }

  /**
   * Travel backward in timeline
   */
  public undo(): RuntimeState | null {
    if (this.pointer > 0) {
      this.pointer--;
      return JSON.parse(JSON.stringify(this.snapshots[this.pointer].state));
    }
    return null;
  }

  /**
   * Travel forward in timeline
   */
  public redo(): RuntimeState | null {
    if (this.pointer < this.snapshots.length - 1) {
      this.pointer++;
      return JSON.parse(JSON.stringify(this.snapshots[this.pointer].state));
    }
    return null;
  }

  /**
   * Directly travel to target timeline segment
   */
  public seekTo(index: number): RuntimeState | null {
    if (index >= 0 && index < this.snapshots.length) {
      this.pointer = index;
      return JSON.parse(JSON.stringify(this.snapshots[this.pointer].state));
    }
    return null;
  }

  /**
   * Branches / Forks active state index into a brand-new timeline preset
   */
  public forkCurrent(): RuntimeSnapshot | null {
    if (this.pointer > -1 && this.pointer < this.snapshots.length) {
      const activeState = this.snapshots[this.pointer].state;
      // Spawn new branched context
      const forkSnapshot: RuntimeSnapshot = {
        id: "fork_branch_" + Math.random().toString(36).substring(2, 6) + "_" + Date.now().toString().substring(8),
        timestamp: Date.now(),
        state: JSON.parse(JSON.stringify(activeState)),
        metaInfo: `Chronological Fork branched directly from timeline segment #${this.pointer}`
      };
      
      this.snapshots = [forkSnapshot];
      this.pointer = 0;
      return forkSnapshot;
    }
    return null;
  }

  public getTimeline(): RuntimeSnapshot[] {
    return this.snapshots;
  }

  public getTimelineIndex(): number {
    return this.pointer;
  }

  public clear() {
    this.snapshots = [];
    this.pointer = -1;
  }
}
