import { CognitiveGoal, ObjectiveTree } from '../types/cognition';
import { RuntimeState } from '../types/state';

export class GoalSystemManager {
  private activeGoals: Map<string, CognitiveGoal> = new Map();
  private goalHierarchy: Record<string, string[]> = {};

  constructor() {
    this.seedDefaultGoals();
  }

  private seedDefaultGoals() {
    const rootGoal: CognitiveGoal = {
      id: "goal_root",
      objective: "Achieve premium local storefront optimization via adaptive design heuristics",
      priority: 10,
      status: 'active',
      category: 'brand',
      metrics: [
        { name: "Brand Alignment Heuristic", targetValue: "95%", currentValue: "90%", status: 'drifting' },
        { name: "Live Conversion Factor", targetValue: ">=3.5%", currentValue: "1.2%", status: 'drifting' }
      ],
      constraints: [
        { type: "XSS_COMPLIANCE", expression: "no_malicious_script", description: "All AST nodes must stay strictly free of <script> and eval tags" },
        { type: "AST_HYDRATION", expression: "ui.length > 0", description: "UI nodes stack must never drop below 1 element rendering" }
      ]
    };

    const auxGoalux: CognitiveGoal = {
      id: "goal_ux_speed",
      objective: "Maximize UX interactive response time via speculative incremental simulation state",
      priority: 8,
      status: 'active',
      category: 'ux',
      metrics: [
        { name: "Interactive State Transition Latency", targetValue: "<0.05ms", currentValue: "0.02ms", status: 'aligned' }
      ],
      constraints: []
    };

    this.activeGoals.set(rootGoal.id, rootGoal);
    this.activeGoals.set(auxGoalux.id, auxGoalux);
    this.goalHierarchy[rootGoal.id] = [auxGoalux.id];
  }

  public registerGoal(goal: CognitiveGoal, parentId?: string) {
    this.activeGoals.set(goal.id, goal);
    if (parentId && this.activeGoals.has(parentId)) {
      if (!this.goalHierarchy[parentId]) {
        this.goalHierarchy[parentId] = [];
      }
      this.goalHierarchy[parentId].push(goal.id);
    }
  }

  public getObjectivesTree(): ObjectiveTree {
    const rootGoal = this.activeGoals.get("goal_root")!;
    const subGoals: CognitiveGoal[] = [];
    for (const [id, goal] of this.activeGoals.entries()) {
      if (id !== "goal_root") {
        subGoals.push(goal);
      }
    }
    return {
      rootGoal,
      subGoals,
      dependencies: { ...this.goalHierarchy }
    };
  }

  public evaluateGoals(state: RuntimeState): CognitiveGoal[] {
    const updated: CognitiveGoal[] = [];
    for (const goal of this.activeGoals.values()) {
      const copy = { ...goal, metrics: [...goal.metrics] };
      
      // Dynamic evaluations of goals against current states
      copy.metrics = copy.metrics.map(met => {
        if (met.name === "Brand Alignment Heuristic") {
          const modeVal = state.cache.bakeryName.includes("Premium") ? "98%" : "90%";
          return {
            ...met,
            currentValue: modeVal,
            status: modeVal === "98%" ? "aligned" : "drifting"
          };
        }
        if (met.name === "Live Conversion Factor") {
          const conversionVal = state.cache.lastCalculatedRevenue > 4300 ? "4.2%" : "3.1%";
          return {
            ...met,
            currentValue: conversionVal,
            status: parseFloat(conversionVal) >= 3.5 ? "aligned" : "drifting"
          };
        }
        return met;
      });

      // Update goal status
      const allDone = copy.metrics.every(m => m.status === 'aligned');
      copy.status = allDone ? 'achieved' : 'active';
      this.activeGoals.set(copy.id, copy);
      updated.push(copy);
    }
    return updated;
  }
}
