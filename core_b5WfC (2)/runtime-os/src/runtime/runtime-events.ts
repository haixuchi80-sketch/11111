import { RuntimeState, DiffOperation, ValidationError } from '../types/runtime';

type EventCallbackMap = {
  'commit': (state: RuntimeState, patches: DiffOperation[]) => void;
  'warning': (error: ValidationError) => void;
  'phase': (stageName: string, detail?: string) => void;
  'effect': (payload: any) => void;
};

/**
 * Deterministic Event Bus System
 */
export class RuntimeEvents {
  private listeners: { [K in keyof EventCallbackMap]?: Set<EventCallbackMap[K]> } = {};

  public on<K extends keyof EventCallbackMap>(event: K, cb: EventCallbackMap[K]): () => void {
    if (!this.listeners[event]) {
      this.listeners[event] = new Set() as any;
    }
    
    this.listeners[event]!.add(cb);
    return () => {
      this.listeners[event]?.delete(cb);
    };
  }

  public emit<K extends keyof EventCallbackMap>(event: K, ...args: Parameters<EventCallbackMap[K]>) {
    const list = this.listeners[event];
    if (list) {
      list.forEach((cb: any) => {
        try {
          cb(...args);
        } catch (err) {
          console.error(`Event Bus dispatch fail during key [${event}]:`, err);
        }
      });
    }
  }

  public clear() {
    this.listeners = {};
  }
}
