export interface RealityIntelligenceState {
  realityComplexityScore: number; // 0 to 100
  stabilityIndex: number; // 0.0 to 1.0
  activePerceptionPathsCount: number;
  perceivedAnomalyCount: number;
}

export interface UniversalGoalFieldState {
  currentUnifyingGoalName: string;
  goalHarmonizationRating: number; // 0 to 100
  entropyGradientIndex: number;
  activeGoalFunnelsCount: number;
}

export interface ConsciousReasoningState {
  reasoningCyclesCount: number;
  isActivelyReasoning: boolean;
  computedLogicalCoherence: number; // 0.0 to 1.0
  activeHypothesisCount: number;
}

export interface SelfEvolutionState {
  isStructureSelfOptimized: boolean;
  computedEvolutionsCount: number;
  highestAchievedStructuralLevel: number;
  lastIntegrationTimestamp: number;
}

export interface IntelligenceTopologyGraph {
  activeTopologicalSegments: number;
  synapticDivergenceFactor: number;
  recursiveRoutingNodesCount: number;
  adaptiveReasoningBridgesActive: number;
}

export interface TemporalReasoningState {
  pastReconstructionEpochs: number;
  currentTemporalTickCount: number;
  predictedFutureOutcomeConfidence: number; // 0.0 to 1.0
  perceivedTemporalFunnelsList: string[];
}

export interface RealityExpansionState {
  allocatedRealityVoxelDimensions: number;
  allocatedEvolutionStatesCount: number;
  cognitiveSpaceExpansionFactor: number;
  activeExpansionBoundariesCount: number;
}

export interface OriginIntelligenceCore {
  isPreDeterministicCoreEnforced: boolean;
  coreAxiomaticSelfAwarenessMultiplier: number;
  originConsciousnessPrimaryVector: string;
}

export interface RealityOptimizationPipeline {
  currentProcessingStage: 'OBSERVE' | 'ANALYZE' | 'MUTATE' | 'SIMULATE' | 'SELECT' | 'EVOLVE' | 'IDLE';
  weaknessesIdentifiedCount: number;
  activeMutationVectorsList: string[];
  lastSimulationSuccessScore: number;
}

export interface EternalEvolutionState {
  uptimeEpochTicks: number;
  currentEternalState: 'Observe' | 'Understand' | 'Reason' | 'Predict' | 'Mutate' | 'Optimize' | 'Expand' | 'Transcend';
  totalEvolutionaryEnergyJoules: number;
}

/**
 * Universal Autonomous Reality Intelligence Substrate Group
 */
export interface AutonomousIntelligenceSubstrate {
  realityIntelligence: RealityIntelligenceState;
  universalGoalField: UniversalGoalFieldState;
  consciousReasoning: ConsciousReasoningState;
  selfEvolution: SelfEvolutionState;
  intelligenceTopology: IntelligenceTopologyGraph;
  temporalReasoning: TemporalReasoningState;
  realityExpansion: RealityExpansionState;
  originIntelligence: OriginIntelligenceCore;
  optimizationPipeline: RealityOptimizationPipeline;
  eternalEvolution: EternalEvolutionState;
}
