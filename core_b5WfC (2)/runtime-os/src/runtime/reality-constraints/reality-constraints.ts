import { RuntimeState, RealityConstraint, MutationRecord } from '../../types/runtime';
import { RealityMemoryField } from '../reality-memory/reality-memory';

export class RealityConstraintEngine implements RealityConstraint {
  public validateMutation(mutation: MutationRecord, state: RuntimeState): boolean {
    const boundary = mutation.impactScore > 0.8 ? 0.5 : 1;
    return state.realityMemory.failures.length < 5 || mutation.impactScore <= boundary;
  }

  public preventCollapse(state: RuntimeState): boolean {
    const safe = state.realityMemory.failures.length < 5 && state.memory.goals.some(goal => goal.status === 'active');
    if (!safe) {
      RealityMemoryField.recordFailure(state, 'RealityConstraint.preventCollapse', 'Prevented potential collapse due to excessive instability markers.', 'critical');
    }
    return safe;
  }

  public maintainCoherence(state: RuntimeState): boolean {
    const coherent = state.realityMemory.timeline.length > 0 && state.memory.goals.length > 0;
    if (!coherent) {
      RealityMemoryField.recordFailure(state, 'RealityConstraint.maintainCoherence', 'Reality coherence degraded. Missing timeline or goal continuity.', 'warning');
    }
    return coherent;
  }

  public stabilizeReality(state: RuntimeState): boolean {
    const coherent = this.maintainCoherence(state);
    const bounded = state.realityMemory.mutations.length < 50;
    if (!bounded) {
      RealityMemoryField.recordFailure(state, 'RealityConstraint.stabilizeReality', 'Mutation boundary exceeded safe limits.', 'error');
    }
    return coherent && bounded;
  }
}
