/**
 * AI Native Runtime OS - Core Type Specifications
 */

// 1. Schema AST Module Types
export interface RuntimeNode {
  id: string;
  type: 'container' | 'text' | 'button' | 'image' | 'card' | 'grid' | 'input' | 'list' | 'badge' | 'metric';
  props: Record<string, any>;
  style?: {
    className?: string; // Tailwind classes
    padding?: string;
    margin?: string;
    bg?: string;
    text?: string;
    border?: string;
    rounded?: string;
    shadow?: string;
    width?: string;
    height?: string;
    gap?: string;
    gridCols?: string;
    [key: string]: any;
  };
  bindings?: Record<string, string>; // Maps dynamic variables from state (e.g., { "props.label": "cache.bakeryName" })
  events?: Record<string, string>; // Maps interactive triggers to Action dispatches
  children?: RuntimeNode[];
}

// Preserve backward-compatibility alias
export type SchemaNode = RuntimeNode;

// 2. Action Engine Specifications
export type ActionSource = 'ai' | 'user' | 'system';

export interface ActionMeta {
  reasoning?: string;
  priority?: 'critical' | 'normal' | 'low';
  deferredMs?: number; // Scheduler planning triggers
  requireConfirmation?: boolean;
}

export interface RuntimeAction {
  id: string;
  type: string;
  source: ActionSource;
  timestamp: number;
  payload: any;
  meta?: ActionMeta;
  reasoning?: string; // Root reasoning shortcut
}

// Map compatibility alias
export type ActionProtocol = RuntimeAction;

// 3. State Engine Specifications & Standard Patches
export interface StatePatch {
  op: 'set' | 'remove' | 'append' | 'replace' | 'merge';
  path: string; // dot-notated route e.g. "cache.bakeryName"
  value?: any;
}

export interface Goal {
  id: string;
  description: string;
  status: 'active' | 'achieved' | 'archived';
  weight: number; // Importance scale 1-10
}

export interface Intent {
  id: string;
  phrase: string;
  confidence: number;
  detectedAt: number;
}

export interface SessionMemory {
  id: string;
  startTime: number;
  interactionCount: number;
  satisfactionEstimate: number; // 0.0 to 1.0
}

export interface RuntimeMemory {
  goals: Goal[];
  intents: Intent[];
  sessions: SessionMemory[];
  actionHistory: RuntimeAction[];
  objective: string;
  conceptualDirectives: string[];
}

// Match historical parameter mapping
export type MemoryContext = RuntimeMemory;

export interface SessionState {
  sessionId: string;
  actionsCounter: number;
  errorCount: number;
  lastActiveTime: number;
  featuresEnabled: Record<string, boolean>;
}

// Match historical parameters
export interface SessionTelemetry {
  actionsCounter: number;
  renderDurationsMs: number[];
  errorCount: number;
  lastActiveTime: string;
  featuresEnabled: Record<string, boolean>;
}

export interface EffectTrigger {
  id: string;
  type: 'notify' | 'highlight' | 'analytics_ping' | 'plugin_callback' | 'api_fetch';
  payload: Record<string, any>;
  status: 'pending' | 'executing' | 'completed' | 'failed';
}

export interface RuntimeCache {
  bakeryName: string;
  demandMetric: string;
  lastCalculatedRevenue: number;
  auditedCompliance: boolean;
}

export interface ActionHistory {
  executedIds: string[];
  undoneIds: string[];
}

export interface RuntimeEnvironment {
  nodeEnv: 'development' | 'production' | 'test';
  port: number;
  appUrl: string;
}

// Meta Evolution Layer Types
export interface RealitySnapshot {
  id: string;
  timestamp: number;
  stateSummary: string;
  stateHash: string;
  note: string;
  source: string;
}

export interface MutationRecord {
  id: string;
  timestamp: number;
  description: string;
  source: string;
  impactScore: number;
  metadata: Record<string, any>;
}

export interface CognitionHistory {
  id: string;
  timestamp: number;
  event: string;
  analysis: string;
  outcome: string;
  confidence: number;
  context: string;
}

export interface FailureRecord {
  id: string;
  timestamp: number;
  context: string;
  error: string;
  severity: 'warning' | 'error' | 'critical';
  resolved: boolean;
}

export interface EvolutionRecord {
  id: string;
  timestamp: number;
  iteration: number;
  improvements: string[];
  performanceDelta: number;
  stabilityIndex: number;
  notes: string;
}

export interface RealityMemory {
  timeline: RealitySnapshot[];
  mutations: MutationRecord[];
  cognition: CognitionHistory[];
  failures: FailureRecord[];
  evolution: EvolutionRecord[];
}

export interface MetaCortex {
  selfObserve(state: RuntimeState): RealitySnapshot;
  selfReason(state: RuntimeState): CognitionHistory;
  selfUpgrade(state: RuntimeState): EvolutionRecord;
  selfStabilize(state: RuntimeState): boolean;
  selfEvolve(state: RuntimeState): EvolutionRecord;
}

export type PressureSource = 'goal_conflict' | 'user_drift' | 'mutation_chaos' | 'entropy_increase' | 'evolution_collapse';

export interface CognitivePressureReport {
  pressureLevel: number;
  sources: PressureSource[];
  recommendations: string[];
}

export interface CognitivePressure {
  assess(state: RuntimeState): CognitivePressureReport;
  getPressureLevel(): number;
}

export interface RealityConstraint {
  validateMutation(mutation: MutationRecord, state: RuntimeState): boolean;
  preventCollapse(state: RuntimeState): boolean;
  maintainCoherence(state: RuntimeState): boolean;
  stabilizeReality(state: RuntimeState): boolean;
}

export interface TemporalAnalysis {
  pastTrends: string[];
  presentState: string;
  futurePredictions: string[];
  optimizationPath: string;
}

export interface TemporalConsciousness {
  analyzePast(state: RuntimeState): string[];
  understandPresent(state: RuntimeState): string;
  simulateFuture(state: RuntimeState): string[];
  optimizeTimeline(state: RuntimeState): TemporalAnalysis;
}

export interface RegulationMetrics {
  evolutionSpeed: number;
  cognitionIntensity: number;
  systemComplexity: number;
  goalBalance: number;
  realityLoad: number;
}

export interface RuntimeRegulation {
  adjustEvolutionSpeed(level: number): void;
  adjustCognitionIntensity(level: number): void;
  controlComplexity(max: number): boolean;
  balanceGoalConflicts(state: RuntimeState): boolean;
  preventRealityOverload(state: RuntimeState): boolean;
  getMetrics(): RegulationMetrics;
}

export interface ExistenceState {
  persistenceId: string;
  lastPersistedAt: number;
  persistenceVersion: number;
  continuityVerified: boolean;
}

export interface ExistencePersistence {
  persistReality(state: RuntimeState): Promise<boolean>;
  restoreReality(): Promise<RuntimeState | null>;
  persistMemory(memory: RealityMemory): Promise<boolean>;
  persistGoals(goals: Goal[]): Promise<boolean>;
  persistEvolution(evolution: EvolutionRecord[]): Promise<boolean>;
  persistTemporal(temporal: TemporalAnalysis): Promise<boolean>;
  verifyContinuity(): Promise<boolean>;
  getExistenceState(): ExistenceState;
}

// ==================== Core Intelligence Pipeline Types ====================

export interface SimpleIntent {
  style: string;
  emotion: string;
  audience: string;
  brandTone: string;
  commerceType: string;
}

export interface IntentAnalysis {
  id: string;
  rawPrompt: string;
  industry: string;
  brandStyle: string;
  businessModel: string;
  keyRequirements: string[];
  inferredObjectives: string[];
  confidence: number;
  simpleIntent?: SimpleIntent;
}

export interface IdentityVector {
  luxury: number;
  cyber: number;
  minimal: number;
  masculine: number;
  authority: number;
  organic: number;
  playful: number;
  premium: number;
}

export interface RealityBlueprintCore {
  heroStrategy: string;
  trustStructure: string;
  productFlow: string;
  conversionFlow: string;
  emotionalStructure: string;
  visualGravity: string;
  interactionPattern: string;
}

export interface ProjectionNode {
  type: string;
  cognitionRole: string;
  emotionalWeight: number;
  projectionStyle: string;
  content: any;
  children?: ProjectionNode[];
}

// ==================== Reality State Graph Types ====================

export interface StateNode {
  id: string;
  type: 'brand' | 'user' | 'product' | 'conversion' | 'layout' | 'trust' | 'emotion' | 'retention';
  value: any;
  weight: number;
  timestamp: number;
  metadata: Record<string, any>;
}

export interface StateEdge {
  id: string;
  from: string;
  to: string;
  type: 'influences' | 'depends_on' | 'correlates' | 'causes';
  strength: number;
}

export interface RealityStateGraph {
  id: string;
  brandIdentity: {
    name: string;
    style: string;
    archetype: string;
    values: string[];
    voice: string;
  };
  trustScore: number;
  emotionalWeight: number;
  userFlowState: {
    currentStage: string;
    stageProgress: number;
    dropOffRate: number;
  };
  conversionPressure: number;
  layoutAttentionHeat: Record<string, number>;
  productGravity: Record<string, number>;
  retentionMemory: {
    returnRate: number;
    averageSession: number;
    loyaltyScore: number;
  };
  stateNodes: StateNode[];
  stateEdges: StateEdge[];
  lastUpdated: number;
  version: number;
}

export interface StateMutation {
  id: string;
  type: 'trust_optimization' | 'conversion_boost' | 'layout_refinement' | 'emotion_tuning' | 'retention_improvement';
  targetNode: string;
  newValue: any;
  oldValue: any;
  reason: string;
  timestamp: number;
  applied: boolean;
}

export interface StateDiff {
  id: string;
  timestamp: number;
  changes: Array<{
    node: string;
    field: string;
    oldValue: any;
    newValue: any;
    delta: number;
  }>;
  significance: 'low' | 'medium' | 'high' | 'critical';
  requiresAction: boolean;
}

export interface MemoryEntry {
  id: string;
  type: 'user_preference' | 'brand_evolution' | 'conversion_pattern' | 'strategy_result';
  content: any;
  timestamp: number;
  relevanceScore: number;
  accessCount: number;
}

export interface MemoryGraph {
  id: string;
  entries: MemoryEntry[];
  preferences: Record<string, any>;
  evolutionHistory: Array<{
    timestamp: number;
    change: string;
    outcome: 'positive' | 'negative' | 'neutral';
  }>;
  bestPractices: Record<string, any>;
  longTermMetrics: Record<string, number[]>;
}

export interface RealityStateEngine {
  getGraph(): RealityStateGraph;
  updateNode(nodeId: string, value: any): void;
  addEdge(from: string, to: string, type: string, strength: number): void;
  getTrustScore(): number;
  getConversionPressure(): number;
  getEmotionalWeight(): number;
}

export interface StateMutationEngine {
  createMutation(type: string, target: string, reason: string): StateMutation;
  applyMutation(mutation: StateMutation): boolean;
  autoMutate(graph: RealityStateGraph): StateMutation[];
  optimizeTrustScore(current: number): StateMutation | null;
  optimizeConversion(current: number): StateMutation | null;
}

export interface StateDiffEngine {
  computeDiff(oldGraph: RealityStateGraph, newGraph: RealityStateGraph): StateDiff;
  detectSignificantChanges(diff: StateDiff): string[];
  trackMetricOverTime(metric: string, value: number): void;
  getTrend(metric: string): 'rising' | 'falling' | 'stable';
}

export interface RealitySynchronizationLayer {
  syncState(graph: RealityStateGraph): Promise<boolean>;
  getConsistentState(): Promise<RealityStateGraph>;
  broadcastChange(change: StateDiff): void;
  subscribe(callback: (graph: RealityStateGraph) => void): () => void;
}

// ==================== Brand Intelligence Types ====================

export interface BrandTrait {
  name: string;
  value: number;
  description: string;
}

export interface IndustryProfile {
  type: 'retail' | 'wholesale' | 'd2c' | 'restaurant' | 'service' | 'subscription';
  subtype: string;
  businessGoals: string[];
  targetCustomers: string[];
  keyTrustSignals: string[];
  conversionPriorities: string[];
  layoutRequirements: string[];
}

export interface StoreSection {
  id: string;
  type: 'hero' | 'brand' | 'products' | 'trust' | 'cta' | 'wholesale' | 'live_stream' | 'contact';
  name: string;
  priority: number;
  purpose: string;
  content: any;
}

export interface BrandDNA {
  id: string;
  name: string;
  archetype: string;
  traits: BrandTrait[];
  personality: {
    coldness: number;
    authority: number;
    industrial: number;
    futuristic: number;
    warmth: number;
    playfulness: number;
    sophistication: number;
    minimalism: number;
  };
  industry: IndustryProfile;
  audience: {
    ageMin: number;
    ageMax: number;
    gender: string;
    incomeLevel: string;
    interests: string[];
    lifestyle: string;
  };
  visualRules: {
    spacing: 'tight' | 'balanced' | 'generous' | 'extravagant';
    hierarchy: 'subtle' | 'clear' | 'dramatic';
    visualBreathing: 'none' | 'moderate' | 'maximal';
    focus: 'distributed' | 'centered' | 'directional';
    typographyRhythm: 'calm' | 'dynamic' | 'aggressive';
  };
  colorEmotion: {
    primary: string;
    secondary: string[];
    accent: string;
    mood: string;
  };
  visualGravity: {
    heroWeight: number;
    productWeight: number;
    trustWeight: number;
    ctaWeight: number;
  };
  conversionPath: string[];
  layoutStrategy: string;
  premiumSpacing: number;
}

export interface UserPsychologyModel {
  decisionStyle: 'emotional_first' | 'logic_first' | 'trust_first';
  purchaseTrigger: string;
  trustSignals: string[];
  emotionalHooks: string[];
}

export interface AestheticRules {
  spacingScale: number[];
  typographyScale: number[];
  colorPalette: string[];
  layoutGrid: number;
  visualRhythm: string;
  whitespaceRatio: number;
}

export interface LayoutPlan {
  heroStructure: string;
  productOrder: string[];
  trustStructure: string;
  contentRhythm: string;
  ctaPosition: string;
  sections: Array<{
    type: string;
    order: number;
    emphasis: number;
  }>;
}

export interface BrandDNAEngine {
  generateDNA(prompt: string): Promise<BrandDNA>;
  getArchetype(prompt: string): string;
  getPersonalityTraits(prompt: string): BrandDNA['personality'];
  getAudienceProfile(prompt: string): BrandDNA['audience'];
}

export interface AestheticEngine {
  generateRules(dna: BrandDNA): AestheticRules;
  getSpacingPreset(dna: BrandDNA): number[];
  getTypographyPreset(dna: BrandDNA): number[];
  getColorMood(dna: BrandDNA): string[];
  getVisualGravity(dna: BrandDNA): BrandDNA['visualGravity'];
}

export interface LayoutIntelligence {
  generateLayout(dna: BrandDNA): LayoutPlan;
  determineHeroStructure(dna: BrandDNA): string;
  determineProductOrder(dna: BrandDNA): string[];
  determineTrustStructure(dna: BrandDNA): string;
  determineCTAPosition(dna: BrandDNA): string;
}

export interface IndustryCognitionEngine {
  analyzeIndustry(prompt: string): IndustryProfile;
  getRetailProfile(subtype: string): IndustryProfile;
  getWholesaleProfile(subtype: string): IndustryProfile;
  getD2CProfile(subtype: string): IndustryProfile;
  getRestaurantProfile(subtype: string): IndustryProfile;
}

export interface StoreIntelligenceEngine {
  generateStoreSections(dna: BrandDNA): StoreSection[];
  generateAutoSections(dna: BrandDNA): StoreSection[];
  determineSectionOrder(dna: BrandDNA): string[];
  generateSectionContent(section: StoreSection, dna: BrandDNA): any;
}

export interface ConversionPsychologyEngine {
  generateModel(dna: BrandDNA): UserPsychologyModel;
  determineDecisionStyle(dna: BrandDNA): string;
  determinePurchaseTrigger(dna: BrandDNA): string;
  determineTrustSignals(dna: BrandDNA): string[];
  determineEmotionalHooks(dna: BrandDNA): string[];
  getConversionPath(dna: BrandDNA): string[];
}

export interface BrandPersonality {
  id: string;
  name: string;
  archetype: string;
  tone: string;
  aesthetic: string;
  colorPalette: string[];
  typography: string;
  values: string[];
  voice: string;
}

export interface ProductUniverse {
  categories: string[];
  heroProducts: string[];
  pricingStrategy: string;
  inventoryType: string;
}

export interface UserJourney {
  awareness: string[];
  consideration: string[];
  conversion: string[];
  retention: string[];
}

export interface ConversionStrategy {
  primaryCTA: string;
  secondaryCTAs: string[];
  socialProof: string[];
  urgencyTriggers: string[];
}

export interface RealityBlueprint {
  id: string;
  intent: IntentAnalysis;
  identity: BrandPersonality;
  productUniverse: ProductUniverse;
  userJourney: UserJourney;
  conversionStrategy: ConversionStrategy;
  storeStructure: string[];
  commerceLogic: string[];
  evolutionCapabilities: string[];
}

export interface RealityNode {
  id: string;
  type: 'store_section' | 'product_group' | 'user_flow' | 'conversion_point' | 'brand_element';
  properties: Record<string, any>;
  children: RealityNode[];
  relationships: string[];
}

export interface RealityGraph {
  id: string;
  blueprintId: string;
  nodes: RealityNode[];
  connections: Array<{ from: string; to: string; type: string }>;
}

export interface IntentEngine {
  analyze(prompt: string): Promise<IntentAnalysis>;
  extractIndustry(prompt: string): string;
  extractStyle(prompt: string): string;
  extractRequirements(prompt: string): string[];
}

export interface IdentityVectorSystem {
  generate(intent: IntentAnalysis): Promise<BrandPersonality>;
  getAestheticPreset(style: string): any;
  getColorPalette(aesthetic: string): string[];
  getTypography(aesthetic: string): string;
}

export interface RealityBlueprintGenerator {
  generate(intent: IntentAnalysis, identity: BrandPersonality): Promise<RealityBlueprint>;
  generateStoreStructure(intent: IntentAnalysis): string[];
  generateProductUniverse(intent: IntentAnalysis): ProductUniverse;
  generateUserJourney(intent: IntentAnalysis): UserJourney;
  generateConversionStrategy(intent: IntentAnalysis): ConversionStrategy;
}

export interface ProjectionCompiler {
  compile(realityGraph: RealityGraph): Promise<RuntimeNode[]>;
  nodeToProjection(realityNode: RealityNode): RuntimeNode;
  generateLayout(blueprint: RealityBlueprint): RuntimeNode[];
}

export interface RealityGraphBuilder {
  build(blueprint: RealityBlueprint): Promise<RealityGraph>;
  createNodes(blueprint: RealityBlueprint): RealityNode[];
  createConnections(nodes: RealityNode[]): Array<{ from: string; to: string; type: string }>;
}

// Core Unified Runtime State Tree
export interface RuntimeState {
  ui: RuntimeNode[];
  memory: RuntimeMemory;
  session: SessionState;
  effects: EffectTrigger[];
  cache: RuntimeCache;
  history: ActionHistory;
  environment: RuntimeEnvironment;
  realityMemory: RealityMemory;
  regulationMetrics: RegulationMetrics;
  existenceState: ExistenceState;
  // Core Intelligence Pipeline State
  currentIntent?: IntentAnalysis;
  currentIdentity?: BrandPersonality;
  currentBlueprint?: RealityBlueprint;
  currentRealityGraph?: RealityGraph;
}

// 4. Time Travel Snapshot Forking Models
export interface RuntimeSnapshot {
  id: string;
  timestamp: number;
  state: RuntimeState;
  actionSource?: RuntimeAction;
  metaInfo?: string;
}

// 5. Diff Operation Standard Outputs
export interface DiffOperation {
  type: 'CREATE_NODE' | 'REMOVE_NODE' | 'MOVE_NODE' | 'UPDATE_PROP';
  target: string; // Element ID coordinate
  payload?: any;
}

// compatibility alias
export type DiffPatch = {
  type: 'add' | 'remove' | 'update';
  nodeId: string;
  path: string;
  oldVal?: any;
  newVal?: any;
  details?: string;
};

// 6. Validations & Middlewares
export interface ValidationError {
  severity: 'error' | 'warning';
  message: string;
  code: string;
  targetId?: string;
  nodeId?: string; // compatibility mapping
}

export interface MiddlewareLog {
  timestamp: number;
  actionId: string;
  actionType: string;
  source: ActionSource;
  status: 'passed' | 'blocked' | 'modified';
  reason?: string;
  error?: string;
}

// Compatibility mappings
export type MiddlewareLogLegacy = {
  timestamp: string;
  actionId: string;
  actionType: string;
  status: 'passed' | 'blocked' | 'modified';
  reason?: string;
  error?: string;
};

// 7. Plugin Runtime Core Architecture
export interface RuntimePlugin {
  name: string;
  actions?: string[]; // Custom action hooks registered
  reducers?: (state: RuntimeState, action: RuntimeAction) => void;
  middleware?: (action: RuntimeAction, state: RuntimeState) => ValidationError | null;
  effects?: (action: RuntimeAction, state: RuntimeState) => EffectTrigger | null;
  schemaExtensions?: RuntimeNode[];
}
