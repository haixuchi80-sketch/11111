import { RuntimeState } from '../types/state';

/**
 * Prompt Context Builder
 */
export class PromptContextBuilder {
  
  public static build(state: RuntimeState, query: string): string {
    return `
SYSTEM ARCHITECTURE: AI Native Operating System Kernel
OBJECTIVE: ${state.memory.objective}
CURRENT GOALS: ${JSON.stringify(state.memory.goals)}
CONCEPTUAL DIRECTIVES: ${state.memory.conceptualDirectives.join('; ')}
CURRENT CORE METRICS telemetry:
 - Total Bakery Revenue calculated: $${state.cache.lastCalculatedRevenue}
 - active Demand Metric: "${state.cache.demandMetric}"
 - Security auditing compliant: ${state.cache.auditedCompliance}

The active UI AST currently is:
${JSON.stringify(state.ui, null, 2)}

User Prompt incoming: "${query}"

You are an AI Native Kernel Dispatch agent. You must compile the user prompt into a structured JSON payload sequence of ActionType updates. 
DO NOT OUTPUT ANY JSX, HTML, OR TEXT CODES. ONLY OUTPUT VALID RAW RUNTIME ACTIONS PROTOCOLS in JSON format.
`;
  }
}
