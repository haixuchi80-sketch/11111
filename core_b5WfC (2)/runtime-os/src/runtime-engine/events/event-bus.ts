import { RuntimeState } from '../types/state';
import { DiffOperation } from '../types/schema';
import { ValidationError } from '../types/runtime';

type EventMap = {
  'commit': (state: RuntimeState, diffs: DiffOperation[]) => void;
  'warning': (error: ValidationError) => void;
  'phase': (stageName: string, message?: string) => void;
  'effect': (payload: any) => void;
};

/**
 * High performance deterministic event transmission pipeline
 */
export class EventBus {
  private listeners: { [K in keyof EventMap]?: Set<EventMap[K]> } = {};

  public subscribe<K extends keyof EventMap>(event: K, cb: EventMap[K]): () => void {
    if (!this.listeners[event]) {
      this.listeners[event] = new Set() as any;
    }
    
    this.listeners[event]!.add(cb);
    return () => {
      this.listeners[event]?.delete(cb);
    };
  }

  public emit<K extends keyof EventMap>(event: K, ...args: Parameters<EventMap[K]>) {
    const subset = this.listeners[event];
    if (subset) {
      subset.forEach((callback: any) => {
        try {
          callback(...args);
        } catch (err) {
          console.error(`Event Bus Callback Fault during [${event}]:`, err);
        }
      });
    }
  }

  public clear() {
    this.listeners = {};
  }
}
