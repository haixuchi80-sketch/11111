import { RuntimeState, RuntimeRegulation, RegulationMetrics } from '../../types/runtime';
import { RealityMemoryField } from '../reality-memory/reality-memory';

export class RuntimeRegulationEngine implements RuntimeRegulation {
  private metrics: RegulationMetrics = {
    evolutionSpeed: 0.5,
    cognitionIntensity: 0.6,
    systemComplexity: 0.4,
    goalBalance: 0.7,
    realityLoad: 0.3
  };

  public adjustEvolutionSpeed(level: number): void {
    this.metrics.evolutionSpeed = Math.max(0.1, Math.min(1, level));
  }

  public adjustCognitionIntensity(level: number): void {
    this.metrics.cognitionIntensity = Math.max(0.1, Math.min(1, level));
  }

  public controlComplexity(max: number): boolean {
    if (this.metrics.systemComplexity > max) {
      this.metrics.systemComplexity = max;
      return true;
    }
    return false;
  }

  public balanceGoalConflicts(state: RuntimeState): boolean {
    const activeGoals = state.memory.goals.filter(g => g.status === 'active');
    const conflicting = activeGoals.filter(g => g.weight <= 3);

    if (conflicting.length > 2) {
      conflicting.forEach(goal => {
        goal.status = 'archived';
        RealityMemoryField.recordFailure(
          state,
          'RuntimeRegulation.balanceGoalConflicts',
          `Archived low-weight goal to reduce conflict: ${goal.description}`,
          'warning'
        );
      });
      this.metrics.goalBalance = Math.min(1, this.metrics.goalBalance + 0.15);
      return true;
    }

    this.metrics.goalBalance = Math.max(0, this.metrics.goalBalance - 0.05);
    return false;
  }

  public preventRealityOverload(state: RuntimeState): boolean {
    const load = state.realityMemory.timeline.length + state.realityMemory.mutations.length + state.realityMemory.cognition.length;
    this.metrics.realityLoad = Math.min(1, load / 200);

    if (this.metrics.realityLoad > 0.8) {
      const removedTimeline = state.realityMemory.timeline.splice(0, Math.floor(state.realityMemory.timeline.length * 0.3));
      RealityMemoryField.recordFailure(
        state,
        'RuntimeRegulation.preventRealityOverload',
        `Pruned timeline to reduce reality load. Removed ${removedTimeline.length} snapshots.`,
        'warning'
      );
      this.metrics.realityLoad = Math.max(0, this.metrics.realityLoad - 0.3);
      return true;
    }

    return false;
  }

  public getMetrics(): RegulationMetrics {
    return { ...this.metrics };
  }
}
