import { RuntimeState } from '../types/state';
import { EventBus } from '../events/event-bus';

export interface ObservationAlert {
  id: string;
  type: 'CONVERSION_ALERT' | 'STRUCTURAL_ANOMALY' | 'COMPLIANCE_DRIFT';
  severity: 'low' | 'medium' | 'high';
  message: string;
  recommendedAction: string;
}

export class ObservationSystem {
  private activeAlerts: ObservationAlert[] = [];
  private eventBus: EventBus;

  constructor(bus: EventBus) {
    this.eventBus = bus;
  }

  public monitor(state: RuntimeState): ObservationAlert[] {
    const alerts: ObservationAlert[] = [];

    // Rule 1: Monitor conversion and telemetry
    if (state.cache.lastCalculatedRevenue < 4500) {
      alerts.push({
        id: "obs_rev_" + Date.now().toString().substring(10),
        type: 'CONVERSION_ALERT',
        severity: 'medium',
        message: `Conversion metric is lagging: Revenue is resting at $${state.cache.lastCalculatedRevenue}.`,
        recommendedAction: "TRIGGER_PLUGIN:AutoThemeAdjuster (Transition into Premium Amber layout)"
      });
    }

    // Rule 2: Monitor compliance auditing
    if (!state.cache.auditedCompliance) {
      alerts.push({
        id: "obs_audit_" + Date.now().toString().substring(10),
        type: 'COMPLIANCE_DRIFT',
        severity: 'high',
        message: "Kernel warning: Security audit posture represents unverified compliance profiles.",
        recommendedAction: "TRIGGER_PLUGIN:AIBusinessAudit"
      });
    }

    // Rule 3: Target layouts empty guard
    if (state.ui.length === 0) {
      alerts.push({
        id: "obs_layout_collapse",
        type: 'STRUCTURAL_ANOMALY',
        severity: 'high',
        message: "Crucial UI Nodes AST contains zero active rendering nodes.",
        recommendedAction: "dispatcher.dispatch({ type: RESET_DESKTOP })"
      });
    }

    this.activeAlerts = alerts;

    // Dispatch warnings to EventBus for visual terminal to subscribe to
    for (const alert of alerts) {
      this.eventBus.emit('warning', {
        severity: alert.severity === 'high' ? 'error' : 'warning',
        message: `[Observation System] ${alert.message} Recommended Action: ${alert.recommendedAction}`,
        code: alert.type
      });
    }

    return alerts;
  }

  public getActiveAlerts(): ObservationAlert[] {
    return this.activeAlerts;
  }
}
