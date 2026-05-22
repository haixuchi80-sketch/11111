import { DynamicRule, DimensionalMemoryCell } from './transcendence';

export interface CollectiveIntelligenceState {
  sharedEvolutionDirectives: string[];
  cognitiveWellnessIndices: Record<string, number>;
  totalKnowledgeNodesCount: number;
}

export interface DistributedConsciousField {
  activeStreamsCount: number;
  unifiedRealityGraphNodesCount: number;
  synchronizedGoalsHash: string;
}

export interface CivilizationMemoryField {
  evolutionHistoryLogs: string[];
  compressedCognitivePatterns: Record<string, string>;
  crossNodeSemanticLinks: string[];
}

export interface RuntimeLawField {
  globalStabilityLaws: DynamicRule[];
  mutationConstraintsMinScale: number;
  cognitiveRulesCount: number;
}

export interface RealityConsensusState {
  consensusStabilityScore: number; // 0 to 100
  isConsensusStable: boolean;
  activeRealityBranches: string[];
  conflictResolutionsLogs: string[];
}

export interface CivilizationGovernanceState {
  cognitiveCollapsePreventionFlag: boolean;
  recursionDepthGovernorLimit: number;
  isGoalPolluted: boolean;
  behavioralBoundariesActivated: string[];
}

export interface EvolutionGovernorState {
  mutationSpeedScale: number; // e.g. 1.0, 1.5
  mutationRigidnessIndex: number; 
  structuralComplexityScore: number;
  dampeningActive: boolean;
}

export interface AutonomousExpansionPlan {
  targetNodeCapacity: number;
  generatedNodeIds: string[];
  copiedCognitiveTopologyType: string;
  expansionTimestamp: number;
}

export interface CrossRealitySynchronizationState {
  temporalEpoch: number;
  synchronizedRealityNodes: string[];
  referenceClockMs: number;
}

export interface InfiniteCivilizationLoopState {
  isActiveForever: boolean;
  loopStepIndex: number;
  currentPhaseName: 'Observe' | 'Learn' | 'Reason' | 'Mutate' | 'Expand' | 'Govern' | 'Stabilize' | 'Transcend';
  totalAccumulatedEnergy: number;
}

/**
 * Combined civilization substrate container
 */
export interface UniversalCivilizationSubstrate {
  collectiveIntelligence: CollectiveIntelligenceState;
  distributedConsciousness: DistributedConsciousField;
  civilizationMemory: CivilizationMemoryField;
  lawField: RuntimeLawField;
  consensus: RealityConsensusState;
  governance: CivilizationGovernanceState;
  evolutionGovernor: EvolutionGovernorState;
  expansionPlan: AutonomousExpansionPlan;
  syncState: CrossRealitySynchronizationState;
  civilizationLoop: InfiniteCivilizationLoopState;
}
