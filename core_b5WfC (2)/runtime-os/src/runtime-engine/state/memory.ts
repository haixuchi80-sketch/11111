import { RuntimeMemory, Goal, Intent } from '../types/state';

export class MemoryEngine {
  
  public static initMemory(): RuntimeMemory {
    return {
      goals: [
        { id: 'g_main', description: 'Bootstrap fully compliant storefront', status: 'active', weight: 9 }
      ],
      intents: [],
      sessions: [],
      objective: "Provide state-of-the-art organic bakery operations metrics telemetry and interactive presets.",
      conceptualDirectives: ["Keep aesthetic exceptionally crisp and warm"]
    };
  }

  public static appendIntent(memory: RuntimeMemory, phrase: string, confidence: number = 0.95): RuntimeMemory {
    const copy = { ...memory };
    copy.intents.push({
      id: "intent_" + Math.random().toString(36).substring(2, 6),
      phrase,
      confidence,
      detectedAt: Date.now()
    });
    return copy;
  }

  public static syncGoal(memory: RuntimeMemory, goalDesc: string, status: 'active' | 'achieved'): RuntimeMemory {
    const copy = { ...memory };
    const idx = copy.goals.findIndex(g => g.description.toLowerCase() === goalDesc.toLowerCase());
    if (idx > -1) {
      copy.goals[idx].status = status;
    } else {
      copy.goals.push({
        id: "goal_" + Math.random().toString(36).substring(2, 6),
        description: goalDesc,
        status,
        weight: 6
      });
    }
    return copy;
  }
}
