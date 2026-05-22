import { RuntimeState } from '../types/state';
import { EvolutionReport } from '../types/cognition';
import { ObservationSystem, ObservationAlert } from '../observation/observation-system';
import { SelfOptimizationEngine } from '../self-optimization/optimizer-engine';
import { RuntimeAction } from '../types/action';

export class EvolutionEngine {
  private generation: number = 1;
  private reportsHistory: EvolutionReport[] = [];
  private observationSystem: ObservationSystem;
  private optimizationEngine: SelfOptimizationEngine = new SelfOptimizationEngine();

  constructor(obs: ObservationSystem) {
    this.observationSystem = obs;
  }

  /**
   * Evaluates active engine fitness: 100 max, subtracting weights for active alerts or drift
   */
  public computeFitness(state: RuntimeState, alerts: ObservationAlert[]): number {
    let score = 100;
    
    // Penalize for compliance drifts or low revenue
    for (const alert of alerts) {
      if (alert.severity === 'high') score -= 25;
      if (alert.severity === 'medium') score -= 10;
      if (alert.severity === 'low') score -= 5;
    }

    // Penalize empty ui paths
    if (state.ui.length === 0) {
      score -= 40;
    }

    return Math.max(score, 0);
  }

  /**
   * Orchestrated Evolution Heuristics Loop tick
   */
  public tickEvolution(state: RuntimeState): { reports: EvolutionReport; suggestions: RuntimeAction[] } {
    const alerts = this.observationSystem.monitor(state);
    const prevScore = this.reportsHistory.length > 0 
      ? this.reportsHistory[this.reportsHistory.length - 1].computedFitnessScore 
      : 70; // boot default

    const fitScore = this.computeFitness(state, alerts);
    const difference = fitScore - prevScore;

    const actionMutations = this.optimizationEngine.compileOptimizations(alerts, state);

    const report: EvolutionReport = {
      timestamp: Date.now(),
      generation: this.generation,
      mutationsCount: actionMutations.length,
      previousFitnessScore: prevScore,
      computedFitnessScore: fitScore,
      fitnessDelta: difference,
      appliedOptimizations: actionMutations.map(act => `[${act.type}] -> ${act.meta?.reasoning || 'Heuristic patch'}`)
    };

    this.reportsHistory.push(report);
    this.generation++;

    return {
      reports: report,
      suggestions: actionMutations
    };
  }

  public getReportsHistory(): EvolutionReport[] {
    return this.reportsHistory;
  }

  public getCurrentGeneration(): number {
    return this.generation;
  }
}
