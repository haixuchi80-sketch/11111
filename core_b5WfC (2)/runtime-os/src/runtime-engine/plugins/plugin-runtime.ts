import { PluginRegistry } from './registry';
import { RuntimeAction } from '../types/action';
import { RuntimeState } from '../types/state';
import { ValidationError, EffectTrigger } from '../types/runtime';

/**
 * Executes plugin lifecycle events
 */
export class PluginRuntime {
  private registry: PluginRegistry;

  constructor(registry: PluginRegistry) {
    this.registry = registry;
  }

  public executeMiddleware(action: RuntimeAction, state: RuntimeState): ValidationError[] {
    const outputs: ValidationError[] = [];
    for (const spec of this.registry.getAll()) {
      if (spec.middleware) {
        try {
          const res = spec.middleware(action, state);
          if (res) outputs.push(res);
        } catch (e) {
          console.error(`Error running plugin middleware [${spec.name}]`, e);
        }
      }
    }
    return outputs;
  }

  public executeReducers(state: RuntimeState, action: RuntimeAction): void {
    for (const spec of this.registry.getAll()) {
      if (spec.reducers) {
        try {
          spec.reducers(state, action);
        } catch (e) {
          console.error(`Error running plugin reducer [${spec.name}]`, e);
        }
      }
    }
  }

  public executeEffects(action: RuntimeAction, state: RuntimeState): EffectTrigger[] {
    const list: EffectTrigger[] = [];
    for (const spec of this.registry.getAll()) {
      if (spec.effects) {
        try {
          const res = spec.effects(action, state);
          if (res) list.push(res);
        } catch (e) {
          console.error(`Error executing plugin side effects [${spec.name}]`, e);
        }
      }
    }
    return list;
  }
}
