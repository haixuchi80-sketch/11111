import { RealityState } from './origin';

/**
 * Aesthetic/conceptual primitives for the simulated ontological engine.
 * These act as clean structural meta-descriptors within our sandboxed simulation.
 */
export interface OntologicalPrimitive {
  id: string;
  category: 'reality' | 'cognition' | 'temporal' | 'evolution';
  description: string;
  currentValue: any;
  lastUpdated: number;
}

/**
 * Standard data structures representing generated rule properties.
 */
export interface DynamicRule {
  id: string;
  lawName: string;
  scope: 'evolution' | 'cognition' | 'optimization' | 'security';
  condition: string;
  effectMultiplier: number;
  isActive: boolean;
}

/**
 * Dimensional mock memory cell representing a snapshot log index.
 */
export interface DimensionalMemoryCell {
  coordinateId: string;
  dimensionName: 'temporal' | 'semantic' | 'evolutionary' | 'collective';
  timestamp: number;
  logSummary: string;
}

/**
 * A simulation-centric representation of higher-order properties.
 * This encapsulates high-concept modeling within grounded, observable metrics.
 */
export interface TranscendentState {
  ontologicalPrimitives: OntologicalPrimitive[];
  activeLaws: DynamicRule[];
  dimensionalMemories: DimensionalMemoryCell[];
  recursionTickCount: number;
  transcendenceScore: number; // Simulated performance index out of 100
}
