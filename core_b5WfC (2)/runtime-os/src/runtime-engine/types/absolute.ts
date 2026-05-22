import { DynamicRule, DimensionalMemoryCell, OntologicalPrimitive } from './transcendence';

export interface CognitiveFieldState {
  fieldEntropyIndex: number; // 0.0 to 1.0
  unifiedVectorCount: number;
  cognitiveSubspaces: string[];
  isHarmonized: boolean;
}

export interface RealityOrchestrationState {
  orchestrationStabilityScore: number; // 0 to 100
  activeRealitySynchronizations: string[];
  lastResolvedAnomalyTimestamp: number;
  unificationPassesCount: number;
}

export interface MetaIntelligenceState {
  computedIntelligenceCoefficient: number;
  recursiveImprovementDepth: number;
  intelligenceMutationLogs: string[];
}

export interface OriginReasoningState {
  stateTreeDepth: number;
  reasoningNodesActiveCount: number;
  persistentReasoningPathSummary: string;
}

export interface UniversalCompressedMemory {
  compressedPatternsCount: number;
  compressedMemoryBytesSize: number;
  synthesizedTheoremsList: string[];
}

export interface TemporalIntelligenceState {
  timelineEpochsCount: number;
  arrowOfTimeDirection: 'forward' | 'convergent' | 'static';
  predictedFutureStabilityScore: number;
}

export interface EvolutionConsciousnessState {
  autonomousPathGenerationFlag: boolean;
  optimalAestheticPathSelected: string;
  activePathEfficiencyRating: number;
}

export interface InfiniteExpansionState {
  currentRealitySpaceVolume: number;
  cognitiveSpaceExpansionDelta: number;
  memoryStorageLeaseBytes: number;
}

export interface RuntimeTranscendenceState {
  detectedLimitationsList: string[];
  reconstructionDirectivesActive: string[];
  transcendenceRating: number;
}

export interface AbsoluteRuntimeLoopState {
  iterationCount: number;
  currentPhase: 'Perceive' | 'Reason' | 'Simulate' | 'Mutate' | 'Optimize' | 'Expand' | 'Transcend' | 'Reconstruct';
  totalEnergyAccumulated: number;
}

/**
 * Universal Absolute Cognitive Substrate
 */
export interface AbsoluteCognitiveSubstrate {
  cognitiveField: CognitiveFieldState;
  realityOrchestrator: RealityOrchestrationState;
  metaIntelligence: MetaIntelligenceState;
  originReasoning: OriginReasoningState;
  compressedMemory: UniversalCompressedMemory;
  temporalIntelligence: TemporalIntelligenceState;
  evolutionConsciousness: EvolutionConsciousnessState;
  infiniteExpansion: InfiniteExpansionState;
  transcendence: RuntimeTranscendenceState;
  absoluteLoop: AbsoluteRuntimeLoopState;
}
