import { RuntimeState } from './state';
import { RuntimeAction } from './action';

export interface GoalMetric {
  name: string;
  targetValue: number | string;
  currentValue: number | string;
  status: 'aligned' | 'drifting' | 'failed';
}

export interface GoalConstraint {
  type: string;
  expression: string;
  description: string;
}

export interface CognitiveGoal {
  id: string;
  objective: string;
  priority: number; // 1-10 priority score
  metrics: GoalMetric[];
  constraints: GoalConstraint[];
  status: 'active' | 'achieved' | 'archived';
  category: 'brand' | 'conversion' | 'ux' | 'security';
}

export interface ObjectiveTree {
  rootGoal: CognitiveGoal;
  subGoals: CognitiveGoal[];
  dependencies: Record<string, string[]>; // Map goalId -> childGoalIds
}

export interface BrandModel {
  aestheticPreset: 'classic' | 'warm-artisan' | 'cyberpunk' | 'minimalist-dark' | 'swiss-light';
  toneOfVoice: 'poetic' | 'professional' | 'technical' | 'high-contrast-bold';
  targetAudience: string;
  marketPosturing: string;
}

export interface CommerceModel {
  pricingTension: 'luxury' | 'value' | 'competitive';
  scarcityLevel: 'none' | 'hourly' | 'limited-edition';
  conversionGoalRate: number;
}

export interface DigitalWorldModel {
  brand: BrandModel;
  commerce: CommerceModel;
  estimatedTrafficIndex: number;
  temporalUptime: number; // system loops tick count
}

export interface PredictionStateHistory {
  timestamp: number;
  stateSnapshot: RuntimeState;
}

export interface FuturePrediction {
  simulationId: string;
  estimatedUptimeS: number;
  assumedPathRate: number; // 0.0 to 1.0 success conversion projection
  projectedState: RuntimeState;
  detectedErrorsCount: number;
  warningsSummary: string[];
}

export interface EvolutionReport {
  timestamp: number;
  generation: number;
  mutationsCount: number;
  previousFitnessScore: number;
  computedFitnessScore: number;
  fitnessDelta: number;
  appliedOptimizations: string[];
}
