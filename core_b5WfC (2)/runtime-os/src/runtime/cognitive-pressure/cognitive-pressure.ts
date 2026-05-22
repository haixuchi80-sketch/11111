import { RuntimeState, CognitivePressure, CognitivePressureReport, PressureSource } from '../../types/runtime';

export class CognitivePressureEngine implements CognitivePressure {
  private lastReport: CognitivePressureReport = {
    pressureLevel: 0,
    sources: [],
    recommendations: []
  };

  public assess(state: RuntimeState): CognitivePressureReport {
    const goalConflict = state.memory.goals.filter(goal => goal.status === 'active' && goal.weight <= 3).length;
    const userDrift = state.memory.intents.length === 0 ? 0.3 : Math.max(0, 0.15 - state.memory.intents[state.memory.intents.length - 1]?.confidence * 0.1);
    const mutationChaos = Math.min(0.25, state.realityMemory.mutations.length * 0.03);
    const entropyIncrease = Math.min(0.2, state.realityMemory.failures.length * 0.05);
    const evolutionCollapse = state.realityMemory.evolution.length === 0 ? 0.15 : Math.min(0.2, state.realityMemory.failures.length * 0.02);

    const pressureLevel = Math.min(1, goalConflict * 0.18 + userDrift + mutationChaos + entropyIncrease + evolutionCollapse);
    const sources: PressureSource[] = [];

    if (goalConflict > 0) sources.push('goal_conflict');
    if (userDrift > 0.15) sources.push('user_drift');
    if (mutationChaos > 0.1) sources.push('mutation_chaos');
    if (entropyIncrease > 0.1) sources.push('entropy_increase');
    if (evolutionCollapse > 0.1) sources.push('evolution_collapse');

    const recommendations = [];
    if (pressureLevel > 0.75) {
      recommendations.push('Increase reasoning depth and enforce reality stabilization.');
    }
    if (goalConflict > 0) {
      recommendations.push('Refine low-weight goals and reduce goal conflict.');
    }
    if (entropyIncrease > 0.1) {
      recommendations.push('Audit failures and lower mutation rate.');
    }

    this.lastReport = {
      pressureLevel,
      sources,
      recommendations
    };

    return this.lastReport;
  }

  public getPressureLevel(): number {
    return this.lastReport.pressureLevel;
  }
}
