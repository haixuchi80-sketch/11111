import { RuntimeMemory, Goal, Intent, RuntimeAction } from '../types/runtime';

/**
 * Memory Context Management Module
 */
export class RuntimeMemoryManager {
  
  public static initMemory(): RuntimeMemory {
    return {
      goals: [
        { id: 'g_1', description: 'Maintain maximum operational uptime', status: 'active', weight: 9 }
      ],
      intents: [],
      sessions: [],
      actionHistory: [],
      objective: "Deploy fully-aligned deterministic organic food and bakery operations telemetry AST.",
      conceptualDirectives: ["Enforce visual comfort ratios on components"]
    };
  }

  /**
   * Appends an AI or User Intent phrase
   */
  public static appendIntent(memory: RuntimeMemory, phrase: string, confidence: number = 0.95): RuntimeMemory {
    const copy = { ...memory };
    const id = "intent_" + Math.random().toString(36).substring(2, 6);
    copy.intents.push({
      id: id,
      phrase: phrase,
      confidence: confidence,
      detectedAt: Date.now()
    });
    return copy;
  }

  /**
   * Adds or satisfies active goals
   */
  public static syncGoal(memory: RuntimeMemory, goalDesc: string, status: 'active' | 'achieved'): RuntimeMemory {
    const copy = { ...memory };
    const existingIdx = copy.goals.findIndex(g => g.description.toLowerCase() === goalDesc.toLowerCase());
    if (existingIdx > -1) {
      copy.goals[existingIdx].status = status;
    } else {
      copy.goals.push({
        id: "goal_" + Math.random().toString(36).substring(2, 6),
        description: goalDesc,
        status: 'active',
        weight: 5
      });
    }
    return copy;
  }
}
