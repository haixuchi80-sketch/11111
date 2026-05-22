import { RuntimeState } from '../types/state';
import { ObjectiveTree, CognitiveGoal } from '../types/cognition';
import { GoalSystemManager } from '../goal-system/goal-manager';
import { WorldModelEngine } from '../world-model/world-model-engine';

export class CognitionEngine {
  private goalManager: GoalSystemManager;
  private worldModel: WorldModelEngine;

  constructor(goals: GoalSystemManager, world: WorldModelEngine) {
    this.goalManager = goals;
    this.worldModel = world;
  }

  /**
   * Translates incoming statements/intent into customized operational strategies
   */
  public analyzeCognitiveIntent(prompt: string, state: RuntimeState): { goalsTree: ObjectiveTree; generatedReasoning: string } {
    const goalsTree = this.goalManager.getObjectivesTree();
    const lPrompt = prompt.toLowerCase();

    // Speculative reasoning simulation
    let reasoning = "AI Native Inference Layer: Dispatched prompt analysis safely. Context memory models adjusted.";

    if (lPrompt.includes("luxury") || lPrompt.includes("boutique")) {
      reasoning = "AI Cognitive Adaptation: Identified high-premium luxury merchant posture direction. Generating matching goals constraints.";
      this.worldModel.updateBrandModel({ aestheticPreset: 'minimalist-dark', toneOfVoice: 'high-contrast-bold' });
      
      const premiumGoal: CognitiveGoal = {
        id: "premium_audited_brand",
        objective: "Enforce ultra-premium artisan user experience and spacing density profiles",
        priority: 9,
        status: 'active',
        category: 'brand',
        metrics: [
          { name: "Visual Spacing Margin Constraints", targetValue: ">=24px grid layout", currentValue: "16px", status: 'drifting' }
        ],
        constraints: []
      };
      this.goalManager.registerGoal(premiumGoal, "goal_root");
    }

    if (lPrompt.includes("audit") || lPrompt.includes("secure") || lPrompt.includes("comply")) {
      reasoning = "AI Security Alignment: Flagged auditing directive commands. Aligning compliance verification tasks.";
      const securityGoal: CognitiveGoal = {
        id: "strict_audit_compliance",
        objective: "Maintain bulletproof sandbox verification of parsed action pipelines",
        priority: 10,
        status: 'active',
        category: 'security',
        metrics: [
          { name: "Audit Signature Verification", targetValue: "Passes Plugin Validations", currentValue: "Pending", status: 'drifting' }
        ],
        constraints: []
      };
      this.goalManager.registerGoal(securityGoal, "goal_root");
    }

    // Evaluate active goals metrics based on current states
    this.goalManager.evaluateGoals(state);

    return {
      goalsTree: this.goalManager.getObjectivesTree(),
      generatedReasoning: reasoning
    };
  }
}
