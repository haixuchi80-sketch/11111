import { CivilizationNode } from '../types/origin';

/**
 * Civilization Network coordinating collective distributed Agent intelligence nodes
 */
export class CivilizationNetworkCore {
  private networkNodes: Map<string, CivilizationNode> = new Map();

  constructor() {
    this.seedDefaultCivilizationNodes();
  }

  private seedDefaultCivilizationNodes() {
    this.networkNodes.set("agent_ux_expert", {
      agentId: "agent_ux_expert",
      nodeName: "Interactive Interface Harmony Node",
      sharedEvolutionDirectives: [
        "Maintain grid alignments to exceed 80% aesthetic consistency ratios.",
        "Highlight telemetry values with highly contrasted primary color tags."
      ],
      collectiveGoalPriority: 9,
      lastHeartbeat: Date.now()
    });

    this.networkNodes.set("agent_security_guard", {
      agentId: "agent_security_guard",
      nodeName: "XSS Sandbox Boundary Guard Core",
      sharedEvolutionDirectives: [
        "Audit action mutations strictly prior to committing to store state.",
        "Throw warning events in cases of deep layout nested stacks exceed 15."
      ],
      collectiveGoalPriority: 10,
      lastHeartbeat: Date.now()
    });
  }

  public registerNode(node: CivilizationNode) {
    this.networkNodes.set(node.agentId, {
      ...node,
      lastHeartbeat: Date.now()
    });
  }

  public pingNode(agentId: string) {
    const node = this.networkNodes.get(agentId);
    if (node) {
      node.lastHeartbeat = Date.now();
    }
  }

  public getNetworkNodes(): CivilizationNode[] {
    return Array.from(this.networkNodes.values());
  }

  /**
   * Translates collective memory from all registered nodes to build a combined list of suggestions
   */
  public compileCollectiveDirectives(): string[] {
    const combinedDirectives: string[] = [];
    for (const node of this.networkNodes.values()) {
      combinedDirectives.push(...node.sharedEvolutionDirectives);
    }
    return combinedDirectives;
  }
}
