import { RuntimeState, StatePatch, RuntimeNode } from '../types/runtime';

/**
 * Initial Operating System Baseline Preset
 */
export const INITIAL_STATE: RuntimeState = {
  ui: [
    {
      id: "root-header",
      type: "container",
      props: { title: "Artisan Bread Storefront" },
      children: [
        {
          id: "header-title-text",
          type: "text",
          props: { label: "🍞 Le Petit Fournil", variant: "primary" }
        },
        {
          id: "header-badge",
          type: "badge",
          props: { label: "AI OS RETAIL MODE", variant: "success" }
        }
      ]
    },
    {
      id: "dashboard-metrics",
      type: "grid",
      props: { title: "Daily Live Telemetry" },
      children: [
        {
          id: "mtr-1",
          type: "metric",
          props: { metricLabel: "Est. Conversion Rate", metricValue: "+8.4%", metricTrend: "up" }
        },
        {
          id: "mtr-2",
          type: "metric",
          props: { metricLabel: "Total Sales Accumulation", metricValue: "$4,290", metricTrend: "up" }
        },
        {
          id: "mtr-3",
          type: "metric",
          props: { metricLabel: "Customer Intent Alignments", metricValue: "98.2%", metricTrend: "neutral" }
        }
      ]
    },
    {
      id: "promo-banner",
      type: "card",
      props: {
        title: "Limited Sourdough Batch Offer",
        subtitle: "Baking hourly with wild organic yeast. Demand peak: Peak breakfast hours."
      },
      children: [
        {
          id: "schedule-pre-order-btn",
          type: "button",
          props: { label: "Schedule Pre-Order", variant: "primary" }
        }
      ]
    }
  ],
  memory: {
    goals: [
      { id: 'g_1', description: 'Introduce boutique warm artisan presets', status: 'active', weight: 8 },
      { id: 'g_2', description: 'Enforce security script checkpoints', status: 'active', weight: 10 }
    ],
    intents: [],
    sessions: [
      { id: 's_initial', startTime: Date.now(), interactionCount: 1, satisfactionEstimate: 0.95 }
    ],
    actionHistory: [],
    objective: "Establish a boutique local organic bakery storefront with state-of-the-art telemetry insights and proactive scheduling.",
    conceptualDirectives: [
      "Keep aesthetic warm, inviting and highly contrasting",
      "Surface quick conversion widgets on top modules",
      "Report micro layout warnings clearly"
    ]
  },
  session: {
    sessionId: "sess_kernel_" + Math.random().toString(36).substring(2, 9),
    actionsCounter: 3,
    errorCount: 0,
    lastActiveTime: Date.now(),
    featuresEnabled: {
      "SYSTEM_CONSTRAINTS_MIDDLEWARE": true,
      "AST_INCREMENTAL_DIFF_RENDER": true,
      "REPLAY_TIME_TRAVEL": true,
      "IMMEDIATE_EFFECT_DISPATCHER": true
    }
  },
  effects: [],
  cache: {
    bakeryName: "Le Petit Fournil",
    demandMetric: "Hour: Peak demand calculated - Warm organic croissants standard output.",
    lastCalculatedRevenue: 4290,
    auditedCompliance: true
  },
  history: {
    executedIds: [],
    undoneIds: []
  },
  environment: {
    nodeEnv: 'production',
    port: 3000,
    appUrl: 'https://ai.studio/build'
  },
  realityMemory: {
    timeline: [],
    mutations: [],
    cognition: [],
    failures: [],
    evolution: []
  },
  regulationMetrics: {
    evolutionSpeed: 0.5,
    cognitionIntensity: 0.6,
    systemComplexity: 0.4,
    goalBalance: 0.7,
    realityLoad: 0.3
  },
  existenceState: {
    persistenceId: `persistence_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    lastPersistedAt: Date.now(),
    persistenceVersion: 1,
    continuityVerified: true
  }
};

/**
 * State Engine
 * Manages immutable tree modifications and selective path patches
 */
export class RuntimeStateEngine {
  
  public static patch(state: RuntimeState, patch: StatePatch): RuntimeState {
    const cloned = JSON.parse(JSON.stringify(state));
    const pathSegments = patch.path.split('.');
    
    let current = cloned;
    for (let i = 0; i < pathSegments.length; i++) {
      const seg = pathSegments[i];
      if (i === pathSegments.length - 1) {
        switch (patch.op) {
          case 'set':
          case 'replace':
            current[seg] = patch.value;
            break;
            
          case 'remove':
            if (Array.isArray(current)) {
              const idx = parseInt(seg, 10);
              if (!isNaN(idx)) current.splice(idx, 1);
            } else {
              delete current[seg];
            }
            break;
            
          case 'append':
            if (!Array.isArray(current[seg])) {
              current[seg] = [];
            }
            current[seg].push(patch.value);
            break;
            
          case 'merge':
            if (typeof current[seg] === 'object' && current[seg] !== null) {
              current[seg] = { ...current[seg], ...patch.value };
            } else {
              current[seg] = patch.value;
            }
            break;
        }
      } else {
        if (!current[seg]) {
          current[seg] = {};
        }
        current = current[seg];
      }
    }
    
    return cloned;
  }
}
