import {
  RealityStateGraph,
  StateDiff,
  StateDiffEngine as StateDiffEngineInterface
} from '../../types/runtime';

export class StateDiffEngine implements StateDiffEngineInterface {
  private metricHistory: Record<string, number[]> = {};

  public computeDiff(
    oldGraph: RealityStateGraph,
    newGraph: RealityStateGraph
  ): StateDiff {
    const changes: StateDiff['changes'] = [];

    if (oldGraph.trustScore !== newGraph.trustScore) {
      changes.push({
        node: 'trust-core',
        field: 'trustScore',
        oldValue: oldGraph.trustScore,
        newValue: newGraph.trustScore,
        delta: newGraph.trustScore - oldGraph.trustScore
      });
    }

    if (oldGraph.conversionPressure !== newGraph.conversionPressure) {
      changes.push({
        node: 'conversion-core',
        field: 'conversionPressure',
        oldValue: oldGraph.conversionPressure,
        newValue: newGraph.conversionPressure,
        delta: newGraph.conversionPressure - oldGraph.conversionPressure
      });
    }

    if (oldGraph.emotionalWeight !== newGraph.emotionalWeight) {
      changes.push({
        node: 'emotion-core',
        field: 'emotionalWeight',
        oldValue: oldGraph.emotionalWeight,
        newValue: newGraph.emotionalWeight,
        delta: newGraph.emotionalWeight - oldGraph.emotionalWeight
      });
    }

    if (oldGraph.userFlowState.dropOffRate !== newGraph.userFlowState.dropOffRate) {
      changes.push({
        node: 'user-flow',
        field: 'dropOffRate',
        oldValue: oldGraph.userFlowState.dropOffRate,
        newValue: newGraph.userFlowState.dropOffRate,
        delta: newGraph.userFlowState.dropOffRate - oldGraph.userFlowState.dropOffRate
      });
    }

    if (oldGraph.retentionMemory.loyaltyScore !== newGraph.retentionMemory.loyaltyScore) {
      changes.push({
        node: 'retention-core',
        field: 'loyaltyScore',
        oldValue: oldGraph.retentionMemory.loyaltyScore,
        newValue: newGraph.retentionMemory.loyaltyScore,
        delta: newGraph.retentionMemory.loyaltyScore - oldGraph.retentionMemory.loyaltyScore
      });
    }

    const significance = this.calculateSignificance(changes);
    const requiresAction = this.requiresAction(changes);

    return {
      id: `diff_${Date.now()}`,
      timestamp: Date.now(),
      changes,
      significance,
      requiresAction
    };
  }

  public detectSignificantChanges(diff: StateDiff): string[] {
    return diff.changes
      .filter(c => Math.abs(c.delta) > 0.1)
      .map(c => `${c.node}.${c.field}`);
  }

  public trackMetricOverTime(metric: string, value: number): void {
    if (!this.metricHistory[metric]) {
      this.metricHistory[metric] = [];
    }
    this.metricHistory[metric].push(value);
    if (this.metricHistory[metric].length > 100) {
      this.metricHistory[metric].shift();
    }
  }

  public getTrend(metric: string): 'rising' | 'falling' | 'stable' {
    const history = this.metricHistory[metric];
    if (!history || history.length < 3) return 'stable';

    const recent = history.slice(-5);
    const firstHalf = recent.slice(0, 2).reduce((a, b) => a + b, 0) / 2;
    const secondHalf = recent.slice(-2).reduce((a, b) => a + b, 0) / 2;
    const delta = secondHalf - firstHalf;

    if (Math.abs(delta) < 0.05) return 'stable';
    return delta > 0 ? 'rising' : 'falling';
  }

  public getMetricHistory(metric: string): number[] {
    return this.metricHistory[metric] || [];
  }

  private calculateSignificance(changes: StateDiff['changes']): StateDiff['significance'] {
    if (changes.length === 0) return 'low';

    const maxDelta = Math.max(...changes.map(c => Math.abs(c.delta)));

    if (maxDelta > 0.3) return 'critical';
    if (maxDelta > 0.15) return 'high';
    if (maxDelta > 0.05) return 'medium';
    return 'low';
  }

  private requiresAction(changes: StateDiff['changes']): boolean {
    return changes.some(c => Math.abs(c.delta) > 0.1);
  }

  public hasCriticalChange(diff: StateDiff): boolean {
    return diff.significance === 'critical';
  }

  public getPositiveChanges(diff: StateDiff): StateDiff['changes'] {
    return diff.changes.filter(c => c.delta > 0);
  }

  public getNegativeChanges(diff: StateDiff): StateDiff['changes'] {
    return diff.changes.filter(c => c.delta < 0);
  }
}
