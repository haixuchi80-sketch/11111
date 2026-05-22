import { RuntimePlugin, RuntimeAction, RuntimeState, ValidationError, EffectTrigger } from '../types/runtime';

/**
 * Extensible Plugin System Registry
 */
export class RuntimePluginSystem {
  private plugins: Map<string, RuntimePlugin> = new Map();

  constructor() {
    this.registerBakeryDefaultPlugins();
  }

  public register(plugin: RuntimePlugin) {
    this.plugins.set(plugin.name, plugin);
  }

  public getPlugins(): RuntimePlugin[] {
    return Array.from(this.plugins.values());
  }

  /**
   * Run plugin validation rules
   */
  public executeMiddleware(action: RuntimeAction, state: RuntimeState): ValidationError[] {
    const warnings: ValidationError[] = [];
    for (const plugin of this.plugins.values()) {
      if (plugin.middleware) {
        try {
          const warn = plugin.middleware(action, state);
          if (warn) {
            warnings.push(warn);
          }
        } catch (e) {
          console.error(`Plugin middleware crash on [${plugin.name}]:`, e);
        }
      }
    }
    return warnings;
  }

  /**
   * Run plugin reducer state updates
   */
  public executeReducers(state: RuntimeState, action: RuntimeAction): void {
    for (const plugin of this.plugins.values()) {
      if (plugin.reducers) {
        try {
          plugin.reducers(state, action);
        } catch (e) {
          console.error(`Plugin reducer crash on [${plugin.name}]:`, e);
        }
      }
    }
  }

  /**
   * Run plugin side effect triggers
   */
  public executeEffects(action: RuntimeAction, state: RuntimeState): EffectTrigger[] {
    const output: EffectTrigger[] = [];
    for (const plugin of this.plugins.values()) {
      if (plugin.effects) {
        try {
          const eff = plugin.effects(action, state);
          if (eff) {
            output.push(eff);
          }
        } catch (e) {
          console.error(`Plugin effect generation crash on [${plugin.name}]:`, e);
        }
      }
    }
    return output;
  }

  /**
   * Automatic injection of default presets
   */
  private registerBakeryDefaultPlugins() {
    // 1. Theme and Aesthetic Auto-Adjuster Plugin
    this.register({
      name: 'ArtisanThemeAdaptorPlugin',
      middleware: (action) => {
        if (action.type === 'TRIGGER_PLUGIN' && action.payload?.pluginName === 'AutoThemeAdjuster') {
          return {
            severity: 'warning',
            message: 'Theme plugin is executing a visual layout reflow on all active containers.',
            code: 'PLUGIN_VISUAL_REFLOW'
          };
        }
        return null;
      },
      reducers: (state, action) => {
        if (action.type === 'TRIGGER_PLUGIN' && action.payload?.pluginName === 'AutoThemeAdjuster') {
          // Cascade dark warm bakeries class adjustments
          const adjustNode = (n: any) => {
            if (n.type === 'container') {
              n.style = {
                className: "flex justify-between items-center bg-zinc-950 text-amber-100 rounded-3xl transition-all duration-300",
                padding: "px-6 py-4"
              };
            }
            if (n.children && n.children.length > 0) {
              n.children.forEach(adjustNode);
            }
          };
          state.ui.forEach(adjustNode);
          state.cache.bakeryName = "Le Petit Fournil (V2 Dark Amber)";
        }
      }
    });

    // 2. Business Audit Integrity Agent Plugin
    this.register({
      name: 'BusinessAuditIntegrityPlugin',
      effects: (action, state) => {
        if (action.type === 'TRIGGER_PLUGIN' && action.payload?.pluginName === 'AIBusinessAudit') {
          return {
            id: "fx_audit_log_" + Math.random().toString(36).substring(2, 6),
            type: 'analytics_ping',
            payload: { sessionId: state.session.sessionId, auditedAt: Date.now() },
            status: 'pending'
          };
        }
        return null;
      },
      reducers: (state, action) => {
        if (action.type === 'TRIGGER_PLUGIN' && action.payload?.pluginName === 'AIBusinessAudit') {
          state.memory.conceptualDirectives.push("Secure operational margins audit passed.");
          state.cache.auditedCompliance = true;
          state.session.featuresEnabled["BUSINESS_AUDITING_INTEGRITY"] = true;
        }
      }
    });
  }
}
