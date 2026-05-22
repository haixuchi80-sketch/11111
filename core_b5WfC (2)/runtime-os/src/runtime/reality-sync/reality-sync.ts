import {
  RealityStateGraph,
  StateDiff,
  RealitySynchronizationLayer as RealitySynchronizationLayerInterface
} from '../../types/runtime';

export class RealitySynchronizationLayer implements RealitySynchronizationLayerInterface {
  private currentState: RealityStateGraph | null = null;
  private subscribers: Array<(graph: RealityStateGraph) => void> = [];
  private pendingDiffs: StateDiff[] = [];

  constructor() {}

  public async syncState(graph: RealityStateGraph): Promise<boolean> {
    try {
      const oldState = this.currentState;
      this.currentState = { ...graph };

      if (oldState) {
        const diff = this.computeDiff(oldState, graph);
        this.pendingDiffs.push(diff);
        this.broadcastChange(diff);
      }

      this.notifySubscribers();
      return true;
    } catch (error) {
      console.error('Reality synchronization failed:', error);
      return false;
    }
  }

  public async getConsistentState(): Promise<RealityStateGraph> {
    if (!this.currentState) {
      throw new Error('No reality state available');
    }
    return { ...this.currentState };
  }

  public broadcastChange(change: StateDiff): void {
    if (change.requiresAction) {
      console.log(`[Reality Sync] Significant change detected: ${change.significance}`);
    }
  }

  public subscribe(callback: (graph: RealityStateGraph) => void): () => void {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  private notifySubscribers(): void {
    if (!this.currentState) return;
    this.subscribers.forEach(callback => {
      try {
        callback({ ...this.currentState! });
      } catch (error) {
        console.error('Subscriber error:', error);
      }
    });
  }

  private computeDiff(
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

    const significance = this.calculateSignificance(changes);

    return {
      id: `sync_diff_${Date.now()}`,
      timestamp: Date.now(),
      changes,
      significance,
      requiresAction: this.requiresAction(changes)
    };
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

  public getPendingDiffs(): StateDiff[] {
    return [...this.pendingDiffs];
  }

  public clearPendingDiffs(): void {
    this.pendingDiffs = [];
  }

  public isSynchronized(): boolean {
    return this.currentState !== null;
  }

  public getSubscriberCount(): number {
    return this.subscribers.length;
  }

  public getLastSyncTime(): number | null {
    return this.currentState?.lastUpdated || null;
  }
}
