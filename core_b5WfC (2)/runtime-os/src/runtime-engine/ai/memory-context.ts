import { RuntimeMemory } from '../types/state';

/**
 * Mental context formatter
 */
export class MemoryContextFormatter {
  
  public static format(memory: RuntimeMemory): string {
    const goalsList = memory.goals.map(g => `- [${g.status.toUpperCase()}] ${g.description} (priority: ${g.weight})`);
    const directives = memory.conceptualDirectives.map(d => `- Directive: ${d}`);
    
    return `
=== AI LONG TERM COGNITIVE REALM ===
Objective Goals:
${goalsList.join('\n') || 'None configured.'}

Conceptual Directives:
${directives.join('\n') || 'None configured.'}
===================================
`;
  }
}
