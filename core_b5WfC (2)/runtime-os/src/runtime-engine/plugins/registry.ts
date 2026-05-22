import { RuntimeState } from '../types/state';
import { RuntimeAction } from '../types/action';
import { ValidationError, EffectTrigger } from '../types/runtime';

export interface RuntimePluginSpec {
  name: string;
  actions?: string[];
  reducers?: (state: RuntimeState, action: RuntimeAction) => void;
  middleware?: (action: RuntimeAction, state: RuntimeState) => ValidationError | null;
  effects?: (action: RuntimeAction, state: RuntimeState) => EffectTrigger | null;
}

/**
 * Registries database for third-party plug-ins
 */
export class PluginRegistry {
  private specs: Map<string, RuntimePluginSpec> = new Map();

  public register(spec: RuntimePluginSpec) {
    this.specs.set(spec.name, spec);
  }

  public get(name: string): RuntimePluginSpec | undefined {
    return this.specs.get(name);
  }

  public getAll(): RuntimePluginSpec[] {
    return Array.from(this.specs.values());
  }

  public clear() {
    this.specs.clear();
  }
}
