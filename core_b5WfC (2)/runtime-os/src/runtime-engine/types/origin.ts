import { RuntimeState } from './state';
import { CognitiveGoal } from './cognition';

/**
 * Origin Reality Space representing the ultimate state universe bounds
 */
export interface RealityState {
  id: string;
  stateSpace: RuntimeState;
  goalSpace: CognitiveGoal[];
  temporalSpace: {
    loopTicker: number;
    timelineBirth: number;
    predictedStateEntropy: number;
  };
  cognitiveSpace: {
    reasoningDirectives: string[];
    activeIntentsCount: number;
    metaReasoningDepth: number;
  };
  evolutionSpace: {
    fitnessScore: number;
    appliedMutationCount: number;
    generationIndex: number;
  };
}

export interface RealityMutation {
  id: string;
  type: 'MUTATION_STATE' | 'MUTATION_GOAL' | 'MUTATION_COGNITIVE' | 'MUTATION_TEMPORAL';
  path: string;
  value: any;
  justification: string;
}

/**
 * Universal Memory Field persistent cross-session knowledge bases
 */
export interface UniversalMemoryField {
  persistentKnowledgeNodes: Record<string, string>;
  evolutionTimelineLogs: string[];
  distributedAgentMemories: Record<string, any>;
  compressedObservations: string[];
}

/**
 * Recursive Meta Reasoning structures
 */
export interface MetaReasoningInsight {
  id: string;
  timestamp: number;
  observedLogicSequence: string;
  evaluationResult: 'logical' | 'divergent' | 'optimized';
  reformattedDirectives: string[];
  cognitiveRefactorJustification: string;
}

/**
 * Distributed AI Civilization Nodes
 */
export interface CivilizationNode {
  agentId: string;
  nodeName: string;
  sharedEvolutionDirectives: string[];
  collectiveGoalPriority: number;
  lastHeartbeat: number;
}
