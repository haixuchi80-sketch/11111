import {
  RealityStateGraph,
  RealityStateEngine as RealityStateEngineInterface,
  StateNode,
  StateEdge,
  BrandPersonality
} from '../../types/runtime';

export class RealityStateEngine implements RealityStateEngineInterface {
  private graph: RealityStateGraph;

  constructor(initialBrand?: BrandPersonality) {
    this.graph = this.createInitialGraph(initialBrand);
  }

  private createInitialGraph(brand?: BrandPersonality): RealityStateGraph {
    return {
      id: `reality_graph_${Date.now()}`,
      brandIdentity: {
        name: brand?.name || 'Generated Brand',
        style: brand?.aesthetic || 'modern',
        archetype: brand?.archetype || 'The Creator',
        values: brand?.values || ['Quality', 'Innovation'],
        voice: brand?.voice || 'Friendly'
      },
      trustScore: 0.75,
      emotionalWeight: 0.65,
      userFlowState: {
        currentStage: 'awareness',
        stageProgress: 0.4,
        dropOffRate: 0.25
      },
      conversionPressure: 0.55,
      layoutAttentionHeat: {
        hero: 0.9,
        products: 0.75,
        trust: 0.6,
        cta: 0.85
      },
      productGravity: {},
      retentionMemory: {
        returnRate: 0.35,
        averageSession: 4.2,
        loyaltyScore: 0.6
      },
      stateNodes: this.createInitialStateNodes(),
      stateEdges: this.createInitialStateEdges(),
      lastUpdated: Date.now(),
      version: 1
    };
  }

  private createInitialStateNodes(): StateNode[] {
    return [
      {
        id: 'trust-core',
        type: 'trust',
        value: 0.75,
        weight: 1.0,
        timestamp: Date.now(),
        metadata: { source: 'initialization' }
      },
      {
        id: 'emotion-core',
        type: 'emotion',
        value: 0.65,
        weight: 0.9,
        timestamp: Date.now(),
        metadata: { source: 'initialization' }
      },
      {
        id: 'conversion-core',
        type: 'conversion',
        value: 0.55,
        weight: 0.95,
        timestamp: Date.now(),
        metadata: { source: 'initialization' }
      },
      {
        id: 'retention-core',
        type: 'retention',
        value: 0.6,
        weight: 0.85,
        timestamp: Date.now(),
        metadata: { source: 'initialization' }
      }
    ];
  }

  private createInitialStateEdges(): StateEdge[] {
    return [
      {
        id: 'edge-trust-conversion',
        from: 'trust-core',
        to: 'conversion-core',
        type: 'influences',
        strength: 0.8
      },
      {
        id: 'edge-emotion-trust',
        from: 'emotion-core',
        to: 'trust-core',
        type: 'correlates',
        strength: 0.7
      },
      {
        id: 'edge-conversion-retention',
        from: 'conversion-core',
        to: 'retention-core',
        type: 'depends_on',
        strength: 0.65
      }
    ];
  }

  public getGraph(): RealityStateGraph {
    return { ...this.graph };
  }

  public updateNode(nodeId: string, value: any): void {
    const nodeIndex = this.graph.stateNodes.findIndex(n => n.id === nodeId);
    if (nodeIndex !== -1) {
      this.graph.stateNodes[nodeIndex] = {
        ...this.graph.stateNodes[nodeIndex],
        value,
        timestamp: Date.now()
      };
    }

    this.propagateChanges(nodeId, value);
    this.updateGraphMetrics(nodeId, value);
    this.graph.lastUpdated = Date.now();
    this.graph.version += 1;
  }

  public addEdge(from: string, to: string, type: string, strength: number): void {
    const edge: StateEdge = {
      id: `edge_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      from,
      to,
      type: type as any,
      strength
    };
    this.graph.stateEdges.push(edge);
  }

  public getTrustScore(): number {
    return this.graph.trustScore;
  }

  public getConversionPressure(): number {
    return this.graph.conversionPressure;
  }

  public getEmotionalWeight(): number {
    return this.graph.emotionalWeight;
  }

  public setBrandIdentity(brand: BrandPersonality): void {
    this.graph.brandIdentity = {
      name: brand.name,
      style: brand.aesthetic,
      archetype: brand.archetype,
      values: brand.values,
      voice: brand.voice
    };
  }

  public updateTrustScore(newScore: number): void {
    this.graph.trustScore = Math.max(0, Math.min(1, newScore));
    this.updateNode('trust-core', newScore);
  }

  public updateConversionPressure(pressure: number): void {
    this.graph.conversionPressure = Math.max(0, Math.min(1, pressure));
    this.updateNode('conversion-core', pressure);
  }

  public updateEmotionalWeight(weight: number): void {
    this.graph.emotionalWeight = Math.max(0, Math.min(1, weight));
    this.updateNode('emotion-core', weight);
  }

  public updateUserFlowStage(stage: string, progress: number, dropOff: number): void {
    this.graph.userFlowState = {
      currentStage: stage,
      stageProgress: Math.max(0, Math.min(1, progress)),
      dropOffRate: Math.max(0, Math.min(1, dropOff))
    };
  }

  public updateLayoutAttention(area: string, heat: number): void {
    this.graph.layoutAttentionHeat[area] = Math.max(0, Math.min(1, heat));
  }

  public updateProductGravity(productId: string, gravity: number): void {
    this.graph.productGravity[productId] = Math.max(0, Math.min(1, gravity));
  }

  public updateRetention(returnRate: number, avgSession: number, loyalty: number): void {
    this.graph.retentionMemory = {
      returnRate: Math.max(0, Math.min(1, returnRate)),
      averageSession: avgSession,
      loyaltyScore: Math.max(0, Math.min(1, loyalty))
    };
  }

  private propagateChanges(nodeId: string, value: any): void {
    const outgoingEdges = this.graph.stateEdges.filter(e => e.from === nodeId);
    outgoingEdges.forEach(edge => {
      const connectedNode = this.graph.stateNodes.find(n => n.id === edge.to);
      if (connectedNode && typeof value === 'number' && typeof connectedNode.value === 'number') {
        const newValue = connectedNode.value + (value * edge.strength * 0.1);
        connectedNode.value = Math.max(0, Math.min(1, newValue));
      }
    });
  }

  private updateGraphMetrics(nodeId: string, value: any): void {
    if (nodeId === 'trust-core' && typeof value === 'number') {
      this.graph.trustScore = value;
    }
    if (nodeId === 'conversion-core' && typeof value === 'number') {
      this.graph.conversionPressure = value;
    }
    if (nodeId === 'emotion-core' && typeof value === 'number') {
      this.graph.emotionalWeight = value;
    }
  }
}
