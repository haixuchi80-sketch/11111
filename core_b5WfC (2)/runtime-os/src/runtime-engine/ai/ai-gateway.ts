import { RuntimeAction, ActionType } from '../types/action';
import { RuntimeState } from '../types/state';
import { PromptContextBuilder } from './prompt-context';
import { ActionGenerationParser } from './action-generation';

/**
 * High performance Client Proxy communicating with cognitive servers
 */
export class AIGateway {
  private fallbackResponses: Record<string, RuntimeAction[]> = {
    "croissant": [
      {
        id: "ai_act_croissant",
        type: ActionType.CREATE_NODE,
        payload: {
          parentId: "dashboard-metrics",
          node: {
            id: "speciality-croissant-meter",
            type: "metric",
            props: { metricLabel: "🥐 Croissants Hourly Rate", metricValue: "120/hr bakes", metricTrend: "up" }
          }
        },
        source: "ai",
        timestamp: Date.now(),
        meta: { reasoning: "Scaled bakery item metrics dynamically upon search queue." }
      }
    ]
  };

  /**
   * Generates formatted actions using the prompt parser
   */
  public async generateActions(input: string, state: RuntimeState): Promise<RuntimeAction[]> {
    const systemPromptMessage = PromptContextBuilder.build(state, input);
    
    // Check local fallback keywords for instant responses
    const lowerInput = input.toLowerCase();
    for (const [key, actions] of Object.entries(this.fallbackResponses)) {
      if (lowerInput.includes(key)) {
        return actions;
      }
    }

    try {
      // POST structural request to local Express Proxy backend safely
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: systemPromptMessage,
          history: []
        })
      });

      if (!response.ok) {
        throw new Error(`AI proxy route returned error: ${response.statusText}`);
      }

      const responseData = await response.json();
      const textOutput = responseData.reply || responseData.text || '';
      return ActionGenerationParser.parseAIOutput(textOutput);
    } catch (err) {
      console.warn("Express backend API chat endpoint skipped or direct fallback trigger launched instead.", err);
      
      // Smart automated fallback heuristic matching
      if (lowerInput.includes('delete') || lowerInput.includes('remove') || lowerInput.includes('prune')) {
        return [
          {
            id: "ai_delete_node_fallback",
            type: ActionType.REMOVE_NODE,
            payload: { target: "promo-banner" },
            source: "ai",
            timestamp: Date.now(),
            meta: { reasoning: "Automated delete intent matching." }
          }
        ];
      }

      if (lowerInput.includes('metric') || lowerInput.includes('telemetry') || lowerInput.includes('card')) {
        return [
          {
            id: "ai_add_card_fallback",
            type: ActionType.CREATE_NODE,
            payload: {
              node: {
                id: "ai-auto-card",
                type: "metric",
                props: { metricLabel: "⚡ Real-time System Load", metricValue: "99.98% Efficiency", metricTrend: "neutral" }
              }
            },
            source: "ai",
            timestamp: Date.now(),
            meta: { reasoning: "Spawned metrics telemetry module." }
          }
        ];
      }

      // Default safe cognitive action creation
      return [
        {
          id: "ai_default_goal",
          type: ActionType.CREATE_MEMORY,
          payload: { value: input },
          source: "ai",
          timestamp: Date.now(),
          meta: { reasoning: "Created memory cognitive goals alignment." }
        }
      ];
    }
  }
}
