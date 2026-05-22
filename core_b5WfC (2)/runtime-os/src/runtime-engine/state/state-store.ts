import { RuntimeState, StatePatch } from '../types/state';
import { StatePatchEngine } from './patch';

/**
 * Standard preset state configuration
 */
export const INITIAL_STATE_PRESET: RuntimeState = {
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
  cache: {
    bakeryName: "Le Petit Fournil",
    demandMetric: "Hour: Peak demand calculated - Warm organic croissants standard output.",
    lastCalculatedRevenue: 4290,
    auditedCompliance: true
  },
  history: []
};

/**
 * State store managing immutable state changes
 */
export class RuntimeStore {
  private activeState: RuntimeState;

  constructor(initialState?: RuntimeState) {
    this.activeState = JSON.parse(JSON.stringify(initialState || INITIAL_STATE_PRESET));
  }

  public getSnapshot(): RuntimeState {
    return JSON.parse(JSON.stringify(this.activeState));
  }

  public apply(patches: StatePatch[]) {
    for (const patch of patches) {
      this.activeState = StatePatchEngine.apply(this.activeState, patch);
    }
  }

  public forceSetState(state: RuntimeState) {
    this.activeState = JSON.parse(JSON.stringify(state));
  }
}
