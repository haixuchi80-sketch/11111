import {
  RealityStateGraph,
  StateMutation,
  StateMutationEngine as StateMutationEngineInterface
} from '../../types/runtime';

export class StateMutationEngine implements StateMutationEngineInterface {
  private mutationHistory: StateMutation[] = [];

  public createMutation(
    type: string,
    target: string,
    reason: string
  ): StateMutation {
    return {
      id: `mutation_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type: type as any,
      targetNode: target,
      newValue: null,
      oldValue: null,
      reason,
      timestamp: Date.now(),
      applied: false
    };
  }

  public applyMutation(mutation: StateMutation): boolean {
    mutation.applied = true;
    this.mutationHistory.push(mutation);
    return true;
  }

  public autoMutate(graph: RealityStateGraph): StateMutation[] {
    const mutations: StateMutation[] = [];

    const trustMutation = this.optimizeTrustScore(graph.trustScore);
    if (trustMutation) {
      mutations.push(trustMutation);
    }

    const conversionMutation = this.optimizeConversion(graph.conversionPressure);
    if (conversionMutation) {
      mutations.push(conversionMutation);
    }

    const emotionMutation = this.optimizeEmotionalWeight(graph.emotionalWeight);
    if (emotionMutation) {
      mutations.push(emotionMutation);
    }

    const retentionMutation = this.optimizeRetention(graph.retentionMemory.loyaltyScore);
    if (retentionMutation) {
      mutations.push(retentionMutation);
    }

    return mutations;
  }

  public optimizeTrustScore(current: number): StateMutation | null {
    if (current < 0.6) {
      const mutation = this.createMutation(
        'trust_optimization',
        'trust-core',
        `Trust score low (${(current * 100).toFixed(1)}%), optimizing...`
      );
      mutation.oldValue = current;
      mutation.newValue = Math.min(1, current + 0.15);
      return mutation;
    }
    return null;
  }

  public optimizeConversion(current: number): StateMutation | null {
    if (current < 0.5) {
      const mutation = this.createMutation(
        'conversion_boost',
        'conversion-core',
        `Conversion pressure low (${(current * 100).toFixed(1)}%), boosting...`
      );
      mutation.oldValue = current;
      mutation.newValue = Math.min(1, current + 0.2);
      return mutation;
    }
    return null;
  }

  public optimizeEmotionalWeight(current: number): StateMutation | null {
    if (current < 0.55) {
      const mutation = this.createMutation(
        'emotion_tuning',
        'emotion-core',
        `Emotional weight low (${(current * 100).toFixed(1)}%), tuning...`
      );
      mutation.oldValue = current;
      mutation.newValue = Math.min(1, current + 0.12);
      return mutation;
    }
    return null;
  }

  public optimizeRetention(current: number): StateMutation | null {
    if (current < 0.5) {
      const mutation = this.createMutation(
        'retention_improvement',
        'retention-core',
        `Loyalty score low (${(current * 100).toFixed(1)}%), improving...`
      );
      mutation.oldValue = current;
      mutation.newValue = Math.min(1, current + 0.18);
      return mutation;
    }
    return null;
  }

  public optimizeLayout(layoutHeat: Record<string, number>): StateMutation | null {
    const lowHeatAreas = Object.entries(layoutHeat)
      .filter(([_, heat]) => heat < 0.5);

    if (lowHeatAreas.length > 0) {
      const mutation = this.createMutation(
        'layout_refinement',
        'layout-attention',
        `Low attention areas detected: ${lowHeatAreas.map(([area]) => area).join(', ')}`
      );
      mutation.oldValue = layoutHeat;
      mutation.newValue = { ...layoutHeat };
      return mutation;
    }
    return null;
  }

  public getMutationHistory(): StateMutation[] {
    return [...this.mutationHistory];
  }

  public getRecentMutations(limit: number = 10): StateMutation[] {
    return [...this.mutationHistory].slice(-limit);
  }

  public getAppliedMutations(): StateMutation[] {
    return this.mutationHistory.filter(m => m.applied);
  }
}
