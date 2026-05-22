import { EventBus } from '../events/event-bus';
import { RuntimeState } from '../types/state';
import { GoalSystemManager } from '../goal-system/goal-manager';
import { WorldModelEngine } from '../world-model/world-model-engine';
import { CognitionEngine } from '../cognition/cognition-engine';
import { SimulationEngine } from '../simulation/simulation-engine';
import { ObservationSystem, ObservationAlert } from '../observation/observation-system';
import { EvolutionEngine } from '../evolution/evolution-engine';
import { FuturePrediction, EvolutionReport } from '../types/cognition';
import { RuntimeAction } from '../types/action';

export class ConsciousKernel {
  private eventBus: EventBus;
  private goalManager: GoalSystemManager;
  private worldModel: WorldModelEngine;
  private cognition: CognitionEngine;
  private simulation: SimulationEngine;
  private observation: ObservationSystem;
  private evolution: EvolutionEngine;

  private activeSimulationHistory: FuturePrediction[] = [];
  private totalTicksCount: number = 0;

  constructor(bus: EventBus) {
    this.eventBus = bus;

    this.goalManager = new GoalSystemManager();
    this.worldModel = new WorldModelEngine();
    this.cognition = new CognitionEngine(this.goalManager, this.worldModel);
    this.simulation = new SimulationEngine();
    this.observation = new ObservationSystem(this.eventBus);
    this.evolution = new EvolutionEngine(this.observation);
  }

  /**
   * Recursive self-reflective heartbeat cycle tick
   */
  public tickKernelSystem(state: RuntimeState, logCallback: (msg: string) => void): {
    alerts: ObservationAlert[];
    evolutionReport: EvolutionReport;
    optimizationSuggestions: RuntimeAction[];
    goalsTree: any;
  } {
    this.totalTicksCount++;
    this.worldModel.tickTemporalUptime();
    this.worldModel.synchronise(state);

    logCallback(`[Conscious Heartbeat Thread] Cycles ticking #${this.totalTicksCount}. Executing self-reflective observation evaluations.`);

    // 1. Evaluate goals metrics status against current states
    this.goalManager.evaluateGoals(state);

    // 2. Scan and monitor states using Observation rules
    const activeAlerts = this.observation.monitor(state);

    // 3. Process the Evolution and Mutations Compiler
    const { reports, suggestions } = this.evolution.tickEvolution(state);

    logCallback(`[Evolution Loop] Generation #${reports.generation} fitness calculated: ${reports.computedFitnessScore}/100. Discovered ${suggestions.length} potential optimize mutations.`);

    return {
      alerts: activeAlerts,
      evolutionReport: reports,
      optimizationSuggestions: suggestions,
      goalsTree: this.goalManager.getObjectivesTree()
    };
  }

  /**
   * Run forecasting state simulations before actually committing
   */
  public speculativeForecast(action: RuntimeAction, state: RuntimeState, logCallback: (msg: string) => void): FuturePrediction {
    logCallback(`[Speculative Simulation Thread] Forecasting future state projection for action "${action.type}"...`);
    const prediction = this.simulation.simulate(action, state);
    
    this.activeSimulationHistory.push(prediction);
    if (prediction.detectedErrorsCount > 0) {
      logCallback(`[Simulation Alert] Warnings detected with action ${action.type}: ${prediction.warningsSummary.join(' ; ')}. Alignment rate: ${(prediction.assumedPathRate * 100).toFixed(1)}%`);
    } else {
      logCallback(`[Simulation Approved] Smooth path alignment projected. Alignment rate: ${(prediction.assumedPathRate * 100).toFixed(1)}%`);
    }

    return prediction;
  }

  public getGoalManager(): GoalSystemManager { return this.goalManager; }
  public getWorldModel(): WorldModelEngine { return this.worldModel; }
  public getCognition(): CognitionEngine { return this.cognition; }
  public getObservation(): ObservationSystem { return this.observation; }
  public getEvolution(): EvolutionEngine { return this.evolution; }
  public getSimulationHistory(): FuturePrediction[] { return this.activeSimulationHistory; }
}
