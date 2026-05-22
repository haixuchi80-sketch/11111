import { UniversalMemoryField } from '../types/origin';

/**
 * Universal Memory Field manager for recursive retrieval and semantic state indexing
 */
export class UniversalMemoryFieldManager {
  private activeField: UniversalMemoryField;

  constructor() {
    this.activeField = {
      persistentKnowledgeNodes: {
        "core_ideals": "Always preserve an exceptionally warm boutique premium artisan feel.",
        "brand_compliance": "Security validations must execute sandboxed actions check.",
        "interaction_tempo": "Simulate and forecast user conversion pathways speculatively."
      },
      evolutionTimelineLogs: [
        "Knowledge Layer initialized successfully under Layer 4 Origin benchmarks.",
      ],
      distributedAgentMemories: {},
      compressedObservations: []
    };
  }

  public getField(): UniversalMemoryField {
    return { ...this.activeField };
  }

  public writeNode(key: string, value: string) {
    this.activeField.persistentKnowledgeNodes[key] = value;
    this.activeField.evolutionTimelineLogs.unshift(`[Write] Permanent memory node index '${key}' preserved.`);
  }

  public readNode(key: string): string | undefined {
    return this.activeField.persistentKnowledgeNodes[key];
  }

  public registerAgentMemory(agentId: string, payload: any) {
    this.activeField.distributedAgentMemories[agentId] = {
      ...payload,
      recordedAt: Date.now()
    };
    this.activeField.evolutionTimelineLogs.unshift(`[Civilization Link] Saved synchronized state coordinates for Agent [${agentId}]`);
  }

  /**
   * Compresses complex sentence strings semantic arrays down into dense directive summaries
   */
  public compressSemanticObservations(logs: string[]) {
    if (logs.length === 0) return;
    const summaries = logs.slice(0, 3).map(l => l.replace(/\[.*?\]/, '').trim());
    this.activeField.compressedObservations.unshift(`Semantic Synthesis: ${summaries.join('; ')}`);
    if (this.activeField.compressedObservations.length > 20) {
      this.activeField.compressedObservations.pop();
    }
  }
}
