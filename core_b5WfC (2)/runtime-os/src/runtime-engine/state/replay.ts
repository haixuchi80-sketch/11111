import { RuntimeState } from '../types/state';
import { RuntimeAction } from '../types/action';
import { RuntimeSnapshot } from '../types/runtime';
import { SnapshotManager } from './snapshot';

/**
 * Replay Timeline and Time Travel Engine
 */
export class ReplayEngine {
  private customSnapshots: RuntimeSnapshot[] = [];
  private pointer: number = -1;

  public pushSnapshot(state: RuntimeState, triggerAction?: RuntimeAction, info?: string) {
    if (this.pointer < this.customSnapshots.length - 1) {
      this.customSnapshots = this.customSnapshots.slice(0, this.pointer + 1);
    }

    const snap = SnapshotManager.create(state, triggerAction, info);
    this.customSnapshots.push(snap);
    this.pointer = this.customSnapshots.length - 1;
  }

  public undo(): RuntimeState | null {
    if (this.pointer > 0) {
      this.pointer--;
      return JSON.parse(JSON.stringify(this.customSnapshots[this.pointer].state));
    }
    return null;
  }

  public redo(): RuntimeState | null {
    if (this.pointer < this.customSnapshots.length - 1) {
      this.pointer++;
      return JSON.parse(JSON.stringify(this.customSnapshots[this.pointer].state));
    }
    return null;
  }

  public seekTo(index: number): RuntimeState | null {
    if (index >= 0 && index < this.customSnapshots.length) {
      this.pointer = index;
      return JSON.parse(JSON.stringify(this.customSnapshots[this.pointer].state));
    }
    return null;
  }

  public forkCurrent(): RuntimeSnapshot | null {
    if (this.pointer > -1 && this.pointer < this.customSnapshots.length) {
      const activeState = this.customSnapshots[this.pointer].state;
      const forkSnapshot: RuntimeSnapshot = {
        id: "fork_" + Math.random().toString(36).substring(2, 6) + "_" + Date.now().toString().substring(8),
        timestamp: Date.now(),
        state: JSON.parse(JSON.stringify(activeState)),
        metaInfo: `Chronological fork split directly from pointer cell #${this.pointer}`
      };
      this.customSnapshots = [forkSnapshot];
      this.pointer = 0;
      return forkSnapshot;
    }
    return null;
  }

  public getTimeline(): RuntimeSnapshot[] {
    return this.customSnapshots;
  }

  public getPointer(): number {
    return this.pointer;
  }

  public clear() {
    this.customSnapshots = [];
    this.pointer = -1;
  }
}
