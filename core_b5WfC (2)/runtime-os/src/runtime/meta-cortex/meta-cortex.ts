import { RuntimeState, MetaCortex, RealitySnapshot, EvolutionRecord, CognitionHistory } from '../../types/runtime';
import { RealityMemoryField } from '../reality-memory/reality-memory';

export class MetaCortexEngine implements MetaCortex {
  private observationCount = 0;
  private reasoningCount = 0;

  public selfObserve(state: RuntimeState): RealitySnapshot {
    this.observationCount += 1;
    const summary = `Observed UI:${state.ui.length}, goals:${state.memory.goals.length}, intents:${state.memory.intents.length}, failures:${state.realityMemory.failures.length}`;
    const snapshot: RealitySnapshot = {
      id: `rm_${Math.random().toString(36).substring(2, 9)}`,
      timestamp: Date.now(),
      stateSummary: summary,
      stateHash: `${state.ui.length}-${state.memory.goals.length}-${state.realityMemory.timeline.length}`,
      note: `MetaCortex self observation #${this.observationCount}`,
      source: 'meta-cortex'
    };

    state.realityMemory.timeline.push(snapshot);
    return snapshot;
  }

  public selfReason(state: RuntimeState): CognitionHistory {
    this.reasoningCount += 1;
    const activeGoals = state.memory.goals.filter(goal => goal.status === 'active').length;
    const conflictRisk = state.memory.goals.filter(goal => goal.weight <= 3).length;
    const analysisText = `Active goals: ${activeGoals}, low-weight risk goals: ${conflictRisk}.`;
    const outcomeText = conflictRisk > 0 ? 'Recommend refocusing low priority goals.' : 'Goal set remains coherent.';

    const cognition: CognitionHistory = {
      id: `cog_${Math.random().toString(36).substring(2, 9)}`,
      timestamp: Date.now(),
      event: 'Self-Reasoning',
      analysis: analysisText,
      outcome: outcomeText,
      confidence: conflictRisk > 0 ? 0.72 : 0.92,
      context: `ObservationCount:${this.observationCount} ReasoningCount:${this.reasoningCount}`
    };

    state.realityMemory.cognition.push(cognition);
    return cognition;
  }

  public selfUpgrade(state: RuntimeState): EvolutionRecord {
    const record: EvolutionRecord = {
      id: `evo_${Math.random().toString(36).substring(2, 9)}`,
      timestamp: Date.now(),
      iteration: state.realityMemory.evolution.length + 1,
      improvements: [
        'Refined self-observation scheduling',
        'Reweighted goal importance heuristics',
        'Improved coherence signal aggregation'
      ],
      performanceDelta: 0.08,
      stabilityIndex: Math.max(0, 1 - state.realityMemory.failures.length * 0.05),
      notes: 'MetaCortex upgrade generated adaptive self-regulation parameters.'
    };

    state.realityMemory.evolution.push(record);
    return record;
  }

  public selfStabilize(state: RuntimeState): boolean {
    const stable = state.realityMemory.failures.length < 3 && state.memory.goals.some(goal => goal.status === 'active');
    if (!stable) {
      RealityMemoryField.recordFailure(
        state,
        'MetaCortex stabilization',
        'Detected instability due to active failure markers or missing active goals.',
        'warning'
      );
    }

    return stable;
  }

  public selfEvolve(state: RuntimeState): EvolutionRecord {
    const upgrade = this.selfUpgrade(state);
    this.selfStabilize(state);
    return upgrade;
  }
}
