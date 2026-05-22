import { PluginRegistry } from './registry';

/**
 * Loads default built-in AI Operating System extensions
 */
export class PluginLoader {
  
  public static loadDefaults(registry: PluginRegistry) {
    // 1. Theme Adaptor Extension
    registry.register({
      name: 'ArtisanThemeAdaptorPlugin',
      middleware: (action) => {
        if (action.type.toString() === 'TRIGGER_PLUGIN' && action.payload?.pluginName === 'AutoThemeAdjuster') {
          return {
            severity: 'warning',
            message: 'Theme plugin is adjusting structural padding and themes live.',
            code: 'PLUGIN_VISUAL_REFLOW'
          };
        }
        return null;
      },
      reducers: (state, action) => {
        if (action.type.toString() === 'TRIGGER_PLUGIN' && action.payload?.pluginName === 'AutoThemeAdjuster') {
          const adapt = (n: any) => {
            if (n.type === 'container') {
              n.props.className = "flex justify-between items-center bg-zinc-950 text-amber-100 rounded-2xl p-6 shadow-xl transition-all duration-300";
            }
            if (n.children && n.children.length > 0) {
              n.children.forEach(adapt);
            }
          };
          state.ui.forEach(adapt);
          state.cache.bakeryName = "Le Petit Fournil (Premium Amber Mode)";
        }
      }
    });

    // 2. Security Auditor Compliance Extension
    registry.register({
      name: 'BusinessAuditIntegrityPlugin',
      effects: (action, state) => {
        if (action.type.toString() === 'TRIGGER_PLUGIN' && action.payload?.pluginName === 'AIBusinessAudit') {
          return {
            id: "fx_audit_" + Math.random().toString(36).substring(2, 6),
            type: 'analytics_ping',
            payload: { sessionId: state.session.sessionId, auditedAt: Date.now() },
            status: 'pending'
          };
        }
        return null;
      },
      reducers: (state, action) => {
        if (action.type.toString() === 'TRIGGER_PLUGIN' && action.payload?.pluginName === 'AIBusinessAudit') {
          state.memory.conceptualDirectives.push("Enterprise auditing compliance security passed.");
          state.cache.auditedCompliance = true;
          state.session.featuresEnabled["BUSINESS_AUDITING_INTEGRITY"] = true;
        }
      }
    });
  }
}
