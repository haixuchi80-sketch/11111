import { RuntimeAction, ActionType } from '../types/action';

/**
 * Parses and validates actions array from AI text outputs
 */
export class ActionGenerationParser {
  
  public static parseAIOutput(text: string): RuntimeAction[] {
    try {
      // Find JSON block first
      let cleanText = text.trim();
      const jsonStart = cleanText.indexOf('[');
      const jsonEnd = cleanText.lastIndexOf(']');
      
      if (jsonStart !== -1 && jsonEnd !== -1) {
        cleanText = cleanText.substring(jsonStart, jsonEnd + 1);
      } else {
        const objStart = cleanText.indexOf('{');
        const objEnd = cleanText.lastIndexOf('}');
        if (objStart !== -1 && objEnd !== -1) {
          cleanText = "[" + cleanText.substring(objStart, objEnd + 1) + "]";
        }
      }

      const parsed = JSON.parse(cleanText);
      const rawList = Array.isArray(parsed) ? parsed : [parsed];

      return rawList.map((item: any, i: number) => {
        return {
          id: item.id || `ai_act_${Math.random().toString(36).substring(2,6)}_${Date.now().toString().substring(11)}_${i}`,
          type: (Object.values(ActionType).includes(item.type) ? item.type : ActionType.CREATE_NODE) as ActionType,
          payload: item.payload || {},
          source: 'ai',
          timestamp: Date.now(),
          meta: {
            reasoning: item.reasoning || item.meta?.reasoning || 'Automated AI cognitive action execution',
            priority: item.priority || item.meta?.priority || 'normal'
          }
        };
      });
    } catch (e) {
      console.warn("Could not parse AI Action JSON payload directly. Falling back to structured search.", e);
      return [];
    }
  }
}
