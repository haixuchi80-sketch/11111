import { RuntimeState } from '../types/state';
import { RealityState, RealityMutation, MetaReasoningInsight } from '../types/origin';
import { RealityEngine } from './origin-reality-engine';
import { UniversalMemoryFieldManager } from './universal-memory';
import { MetaReasoningCore } from './meta-reasoning-core';
import { ConsciousKernel } from '../conscious-loop/conscious-kernel';
import { RealitySynthesisEngine } from './reality-synthesis-engine';

export interface AutonomousLoopReport {
  timestamp: number;
  loopIndex: number;
  currentReality: RealityState;
  detectedMutations: RealityMutation[];
  metaInsight: MetaReasoningInsight;
  currentFitness: number;
}

/**
 * Autonomous Conscious Loop coordinating continuous self-operating feedback threads
 */
export class AutonomousConsciousLoop {
  private realityEngine: RealityEngine = new RealityEngine();
  private memoryField: UniversalMemoryFieldManager = new UniversalMemoryFieldManager();
  private metaReasoning: MetaReasoningCore = new MetaReasoningCore();
  
  private loopCounter: number = 0;
  private loopHistory: AutonomousLoopReport[] = [];

  /**
   * Performs a single complete pass of the supreme loop
   */
  public executeLoopStep(
    state: RuntimeState, 
    consciousKernel: ConsciousKernel, 
    realitySynthesisEngine: RealitySynthesisEngine,
    logFn: (msg: string) => void
  ): AutonomousLoopReport {
    this.loopCounter++;
    
    // 1. Perceive & Understand
    logFn(`[Autonomous Loop #${this.loopCounter}] Status: Perceiving environment telemetry indicators.`);
    const alerts = consciousKernel.getObservation().monitor(state);

    // 2. Model (Construct active reality state)
    logFn(`[Autonomous Loop #${this.loopCounter}] Status: Modelling digital workspace state variables.`);
    const goalsTree = consciousKernel.getGoalManager().getObjectivesTree();
    const allGoalsList = [goalsTree.rootGoal, ...goalsTree.subGoals];
    const reality = this.realityEngine.constructReality(state, allGoalsList);

    // 3. Reason & Predict (Using Meta Reasoning + Forecaster)
    logFn(`[Autonomous Loop #${this.loopCounter}] Status: Evaluating previous decisions via Meta Reasoning Core.`);
    const recentActionTypes = state.history.slice(0, 5).map(a => a.type.toString());
    const recentLogsSummary = state.history.slice(0, 5).map(a => a.meta?.reasoning || '');
    const metaInsight = this.metaReasoning.recursivelyEvaluateThinking(recentActionTypes, recentLogsSummary);

    // Compress logs to long-term memory
    this.memoryField.compressSemanticObservations(recentLogsSummary);

    // 4. Mutate & Optimize
    logFn(`[Autonomous Loop #${this.loopCounter}] Status: Running evolution mutations heuristics.`);
    const mutations = this.realityEngine.evolveReality(reality);
    reality.evolutionSpace.appliedMutationCount += mutations.length;

    for (const mut of mutations) {
      if (realitySynthesisEngine) {
        realitySynthesisEngine.recordMutationCell(mut.id, mut.justification);
      }
    }

    // Evaluate fitness score
    const fitness = consciousKernel.getEvolution().computeFitness(state, alerts);
    reality.evolutionSpace.fitnessScore = fitness;
    reality.evolutionSpace.generationIndex = consciousKernel.getEvolution().getCurrentGeneration();

    // 5. Expand & Record
    logFn(`[Autonomous Loop #${this.loopCounter}] Status: Step completed. Fitness score calibrated at ${fitness}/100.`);
    
    const report: AutonomousLoopReport = {
      timestamp: Date.now(),
      loopIndex: this.loopCounter,
      currentReality: reality,
      detectedMutations: mutations,
      metaInsight,
      currentFitness: fitness
    };

    this.loopHistory.unshift(report);
    if (this.loopHistory.length > 50) {
      this.loopHistory.pop();
    }

    return report;
  }

  public getLoopHistory(): AutonomousLoopReport[] {
    return this.loopHistory;
  }

  public getMemoryField(): UniversalMemoryFieldManager {
    return this.memoryField;
  }

  public getMetaReasoning(): MetaReasoningCore {
    return this.metaReasoning;
  }
}
