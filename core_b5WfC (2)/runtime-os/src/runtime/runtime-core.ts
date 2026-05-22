import { 
  RuntimeState, 
  RuntimeAction, 
  RuntimeNode, 
  DiffOperation, 
  ValidationError, 
  MiddlewareLog,
  EffectTrigger 
} from '../types/runtime';
import { INITIAL_STATE, RuntimeStateEngine } from './runtime-state';
import { RuntimeValidator } from './runtime-validator';
import { RuntimeDiffEngine } from './runtime-diff';
import { RuntimeSchemaEngine } from './runtime-schema';
import { RuntimeMemoryManager } from './runtime-memory';
import { RuntimeScheduler } from './runtime-scheduler';
import { RuntimeEvents } from './runtime-events';
import { RuntimeEffectsEngine } from './runtime-effects';
import { RuntimeReplayEngine } from './runtime-replay';
import { RuntimePluginSystem } from './runtime-plugin-system';
import { MetaCortexEngine } from './meta-cortex/meta-cortex';
import { RealityMemoryField } from './reality-memory/reality-memory';
import { CognitivePressureEngine } from './cognitive-pressure/cognitive-pressure';
import { RecursiveEvolutionEngine } from './recursive-evolution/recursive-evolution';
import { RealityConstraintEngine } from './reality-constraints/reality-constraints';
import { TemporalConsciousnessEngine } from './temporal-consciousness/temporal-consciousness';
import { RuntimeRegulationEngine } from './runtime-regulation/runtime-regulation';
import { ExistencePersistenceEngine } from './existence-persistence/existence-persistence';
import { IntentEngine } from './intent-engine/intent-engine';
import { IdentityVectorSystemSimple } from './identity-vector/identity-vector-simple';
import { RealityBlueprintSimple } from './reality-blueprint/reality-blueprint-simple';
import { ProjectionCompiler } from './projection-compiler/projection-compiler';
import { RealityStateEngine } from './reality-state/reality-state-engine';
import { StateMutationEngine } from './state-mutation/state-mutation-engine';
import { StateDiffEngine } from './state-diff/state-diff-engine';
import { MemoryGraphSystem } from './memory-graph/memory-graph';
import { RealitySynchronizationLayer } from './reality-sync/reality-sync';
import { BrandDNAEngine } from './brand-dna/brand-dna-engine';
import { AestheticEngine } from './aesthetic-engine/aesthetic-engine';
import { LayoutIntelligence } from './layout-intelligence/layout-intelligence';
import { ConversionPsychologyEngine } from './conversion-psychology/conversion-psychology';
import { IndustryCognitionEngine } from './industry-cognition/industry-cognition';
import { StoreIntelligenceEngine } from './store-intelligence/store-intelligence';
import { RuntimeControlLayer } from './ui-awareness/runtime-control';
import { UI_MAP, mapUserIntentToUIAction } from './ui-awareness/ui-map';

/**
 * AI Native commerce Operating Runtime (Aincor Kernel Core)
 * Synthesizes all independent systems into a unified declarative engine
 */
export class RuntimeCore {
  private state: RuntimeState;
  
  // Independent core modules
  private scheduler: RuntimeScheduler = new RuntimeScheduler();
  private events: RuntimeEvents = new RuntimeEvents();
  private effectsEngine: RuntimeEffectsEngine;
  private replayEngine: RuntimeReplayEngine = new RuntimeReplayEngine();
  private pluginSystem: RuntimePluginSystem = new RuntimePluginSystem();
  
  // Meta Evolution Layer Engines
  private metaCortex: MetaCortexEngine = new MetaCortexEngine();
  private cognitivePressure: CognitivePressureEngine = new CognitivePressureEngine();
  private recursiveEvolution: RecursiveEvolutionEngine = new RecursiveEvolutionEngine();
  private realityConstraints: RealityConstraintEngine = new RealityConstraintEngine();
  private temporalConsciousness: TemporalConsciousnessEngine = new TemporalConsciousnessEngine();
  private runtimeRegulation: RuntimeRegulationEngine = new RuntimeRegulationEngine();
  private existencePersistence: ExistencePersistenceEngine = new ExistencePersistenceEngine();

  // Core Intelligence Pipeline Engines
  private intentEngine: IntentEngine = new IntentEngine();
  private identityVector: IdentityVectorSystemSimple = new IdentityVectorSystemSimple();
  private realityBlueprint: RealityBlueprintSimple = new RealityBlueprintSimple();
  private projectionCompiler: ProjectionCompiler = new ProjectionCompiler();

  // Reality State Graph Engines
  private realityStateEngine: RealityStateEngine = new RealityStateEngine();
  private stateMutationEngine: StateMutationEngine = new StateMutationEngine();
  private stateDiffEngine: StateDiffEngine = new StateDiffEngine();
  private memoryGraph: MemoryGraphSystem = new MemoryGraphSystem();
  private realitySync: RealitySynchronizationLayer = new RealitySynchronizationLayer();

  // Brand Intelligence & Aesthetic Engines
  private brandDNAEngine: BrandDNAEngine = new BrandDNAEngine();
  private aestheticEngine: AestheticEngine = new AestheticEngine();
  private layoutIntelligence: LayoutIntelligence = new LayoutIntelligence();
  private conversionPsychology: ConversionPsychologyEngine = new ConversionPsychologyEngine();
  private industryCognition: IndustryCognitionEngine = new IndustryCognitionEngine();
  private storeIntelligence: StoreIntelligenceEngine = new StoreIntelligenceEngine();
  
  private middlewareLogs: MiddlewareLog[] = [];
  private systemConsoleLogs: string[] = [];

  constructor(initialState?: RuntimeState) {
    this.state = JSON.parse(JSON.stringify(initialState || INITIAL_STATE));
    
    // Bind console logging helper
    this.effectsEngine = new RuntimeEffectsEngine((msg) => this.logToSystem(msg));
    
    // Push baseline baseline checkpoint
    this.replayEngine.pushSnapshot(this.state, undefined, "Initial state preset boot");
  }

  public getSnapshotState(): RuntimeState {
    return this.state;
  }

  public getLogs(): MiddlewareLog[] {
    return this.middlewareLogs;
  }

  public getSystemLogs(): string[] {
    return this.systemConsoleLogs;
  }

  public getTimeline() {
    return this.replayEngine.getTimeline();
  }

  public getTimelineIndex(): number {
    return this.replayEngine.getTimelineIndex();
  }

  public getScheduler() {
    return this.scheduler;
  }

  public getEventsBus() {
    return this.events;
  }

  private logToSystem(message: string) {
    const timestamp = new Date().toLocaleTimeString();
    this.systemConsoleLogs.unshift(`[${timestamp}] ${message}`);
  }

  /**
   * Travel timeline indexes deterministically
   */
  public undo(): boolean {
    const historicalState = this.replayEngine.undo();
    if (historicalState) {
      const oldUI = this.state.ui;
      this.state = historicalState;
      const patches = RuntimeDiffEngine.compute(oldUI, this.state.ui);
      this.events.emit('commit', this.state, patches);
      this.logToSystem(`Time Travel: Reverted pointer back to snapshot #${this.replayEngine.getTimelineIndex()}`);
      return true;
    }
    return false;
  }

  public redo(): boolean {
    const historicalState = this.replayEngine.redo();
    if (historicalState) {
      const oldUI = this.state.ui;
      this.state = historicalState;
      const patches = RuntimeDiffEngine.compute(oldUI, this.state.ui);
      this.events.emit('commit', this.state, patches);
      this.logToSystem(`Time Travel: Advanced timeline pointer forward to snapshot #${this.replayEngine.getTimelineIndex()}`);
      return true;
    }
    return false;
  }

  public travelTo(index: number): boolean {
    const historicalState = this.replayEngine.seekTo(index);
    if (historicalState) {
      const oldUI = this.state.ui;
      this.state = historicalState;
      const patches = RuntimeDiffEngine.compute(oldUI, this.state.ui);
      this.events.emit('commit', this.state, patches);
      this.logToSystem(`Time Travel: Seeking timeline to node snapshot index #${index}`);
      return true;
    }
    return false;
  }

  /**
   * Forks standard chronological timeline into isolated active state branches
   */
  public forkStateBranch(): boolean {
    const forkedSnapshot = this.replayEngine.forkCurrent();
    if (forkedSnapshot) {
      this.state = JSON.parse(JSON.stringify(forkedSnapshot.state));
      this.logToSystem("Timeline Branched: Fork state established successfully. Preceding timelines truncated.");
      return true;
    }
    return false;
  }

  /**
   * Core Kernel Dispatch Pipeline (Action Lifecycle Execution Layer)
   * Runs sequentially through validation middlewares, commits state, and launches side-effects.
   */
  public dispatch(rawAction: Partial<RuntimeAction>): { success: boolean; errors: ValidationError[]; patches: DiffOperation[] } {
    const startTimestamp = Date.now();
    const actionId = rawAction.id || "action_kernel_" + Math.random().toString(36).substring(2, 9);
    
    // Complete input structure
    const action: RuntimeAction = {
      id: actionId,
      type: rawAction.type || 'CREATE_NODE',
      source: rawAction.source || 'user',
      timestamp: rawAction.timestamp || Date.now(),
      payload: rawAction.payload || {},
      meta: rawAction.meta || { priority: 'normal', reasoning: 'Operating modifier' }
    };

    this.logToSystem(`Dispatcher Input Action trigger: "${action.type}" via source [${action.source}]`);

    // 1. Structural Checker & Security validation
    const validationErrors = RuntimeValidator.validate(action, this.state);
    
    // Run plugin custom constraints validator middlewares
    const pluginWarnings = this.pluginSystem.executeMiddleware(action, this.state);
    const combinedErrors = [...validationErrors, ...pluginWarnings];
    
    const fatalErrors = combinedErrors.filter(e => e.severity === 'error');

    if (fatalErrors.length > 0) {
      // Record transaction failure parameters
      this.middlewareLogs.unshift({
        timestamp: Date.now(),
        actionId: actionId,
        actionType: action.type,
        source: action.source,
        status: 'blocked',
        reason: fatalErrors.map(f => f.message).join('; '),
        error: 'Execution halted: Schema security gate violation.'
      });
      
      this.state.session.errorCount++;
      this.logToSystem(`Kernel Error Safety Interrupt: Blocked transaction [${action.type}]`);
      
      combinedErrors.forEach(err => {
        this.events.emit('warning', err);
      });

      return { success: false, errors: combinedErrors, patches: [] };
    }

    // Capture standard pre-immutable copy to calculate diff operations
    const oldStateCopy = JSON.parse(JSON.stringify(this.state));

    try {
      // 2. Reducer Execution Sequence
      this.executeKernelReducer(action);

      // Execute plugin reducer updates
      this.pluginSystem.executeReducers(this.state, action);

      // 3. Schema Recalculation & Template variable Interpolations
      this.state.ui = RuntimeSchemaEngine.interpolateBindings(this.state.ui, this.state);

      // 4. State & AST Diff Computation
      const diffPatches = RuntimeDiffEngine.compute(oldStateCopy.ui, this.state.ui);

      // 5. Track Cognitive Intent Memory updates
      if (action.type === 'UPDATE_MEMORY_GOAL' && action.payload?.value) {
        this.state.memory = RuntimeMemoryManager.syncGoal(this.state.memory, action.payload.value, 'active');
      }

      // 6. Spawn Async Side-Effect Triggers
      const pluginEffects = this.pluginSystem.executeEffects(action, this.state);
      pluginEffects.forEach(fx => this.effectsEngine.enqueue(fx));

      // Standard telemetry analytics effects
      this.effectsEngine.enqueue({
        id: "telemetry_fx_" + Math.random().toString(36).substring(2, 6),
        type: 'analytics_ping',
        payload: { sessionId: this.state.session.sessionId, actionsCounter: this.state.session.actionsCounter },
        status: 'pending'
      });

      // Increment sessions metrics
      this.state.session.actionsCounter++;
      this.state.session.lastActiveTime = Date.now();

      // Log middleware transaction success
      const blockWarningOnly = combinedErrors.some(v => v.severity === 'warning');
      this.middlewareLogs.unshift({
        timestamp: Date.now(),
        actionId: actionId,
        actionType: action.type,
        source: action.source,
        status: blockWarningOnly ? 'modified' : 'passed',
        reason: combinedErrors.length > 0 ? 'Passed warnings: ' + combinedErrors.map(v => v.message).join('; ') : 'Successfully dispatches immutable AST adjustments.'
      });

      // 7. Commit to Snapshot Replay historical log
      this.replayEngine.pushSnapshot(
        this.state, 
        action, 
        action.meta?.reasoning || `Resolved logical ${action.type}`
      );

      // 8. Run Side-Effects asynchronously (Flush side-effects queue)
      this.effectsEngine.executePending((path, val) => {
        this.state = RuntimeStateEngine.patch(this.state, { op: 'set', path, value: val });
      });

      // 9. Broadcast Event listeners
      this.events.emit('commit', this.state, diffPatches);

      this.logToSystem(`Transaction completed successfully: [${action.type}] - Generated AST differences operations count: ${diffPatches.length}`);

      return { success: true, errors: combinedErrors, patches: diffPatches };

    } catch (err: any) {
      // Reducer crash transaction recovery safety: rollback state state immutably
      this.state = oldStateCopy;

      this.middlewareLogs.unshift({
        timestamp: Date.now(),
        actionId: actionId,
        actionType: action.type,
        source: action.source,
        status: 'blocked',
        reason: 'Internal Reducer transaction fault - secure state rollback achieved.',
        error: err.message || 'Fatal execution anomaly.'
      });

      this.state.session.errorCount++;
      this.logToSystem(`Kernel Panic (Rollback achieved): ${err.message || 'Anomaly'}`);

      return {
        success: false,
        errors: [{ severity: 'error', message: `Kernel Panic: ${err.message}`, code: 'KERNEL_REDUCER_EXCEPTION' }],
        patches: []
      };
    }
  }

  /**
   * Action Router Logic modifying State references deterministically
   */
  private executeKernelReducer(action: RuntimeAction) {
    switch (action.type) {
      case 'CREATE_NODE': {
        const parentId = action.payload?.parentId;
        const candidate = action.payload?.node;
        if (!candidate) throw new Error("CREATE_NODE action requires fields: 'node'");

        const newNode: RuntimeNode = {
          id: candidate.id || "node_" + Math.random().toString(36).substring(2, 6),
          type: candidate.type || "text",
          props: candidate.props || {},
          bindings: candidate.bindings || {},
          events: candidate.events || {},
          children: candidate.children || []
        };

        const success = RuntimeSchemaEngine.insertNode(this.state.ui, parentId, newNode, action.payload?.position);
        if (!success) throw new Error(`Parent referential boundary [${parentId}] missing inside AST structure`);
        break;
      }

      case 'UPDATE_NODE': {
        const nodeId = action.payload?.nodeId || action.payload?.target;
        const updates = action.payload?.updates;
        if (!nodeId || !updates) throw new Error("UPDATE_NODE action requires fields: 'nodeId' / 'target' & 'updates'");

        const success = RuntimeSchemaEngine.updateNode(this.state.ui, nodeId, updates);
        if (!success) throw new Error(`Update targets [${nodeId}] omitted or inaccessible`);
        break;
      }

      case 'DELETE_NODE': {
        const nodeId = action.payload?.nodeId || action.payload?.target;
        if (!nodeId) throw new Error("DELETE_NODE action requires target coordinate");

        const success = RuntimeSchemaEngine.deleteNode(this.state.ui, nodeId);
        if (!success) throw new Error(`Prune targets [${nodeId}] could not be found`);
        break;
      }

      case 'REORDER_NODES': {
        const nodeId = action.payload?.nodeId;
        const position = action.payload?.position;
        if (nodeId === undefined || position === undefined) {
          throw new Error("REORDER_NODES action requires nodeId and position params");
        }
        const index = this.state.ui.findIndex(n => n.id === nodeId);
        if (index > -1) {
          // Splice array reorder
          const [removed] = this.state.ui.splice(index, 1);
          this.state.ui.splice(position, 0, removed);
        } else {
          throw new Error("Reorder target node is not located in Root levels");
        }
        break;
      }

      case 'SET_STATE': {
        const path = action.payload?.statePath;
        const val = action.payload?.value;
        if (!path) throw new Error("SET_STATE requires statePath parameter");

        this.state = RuntimeStateEngine.patch(this.state, { op: 'set', path, value: val });
        break;
      }

      case 'RESET_DESKTOP': {
        this.state = JSON.parse(JSON.stringify(INITIAL_STATE));
        this.state.session.sessionId = "sess_kernel_" + Math.random().toString(36).substring(2, 9);
        break;
      }

      case 'MERGE_SCHEMA': {
        const schema = action.payload?.schema;
        if (!schema || !Array.isArray(schema)) {
          throw new Error("MERGE_SCHEMA requires payload schema array list");
        }
        this.state.ui = JSON.parse(JSON.stringify(schema));
        break;
      }

      case 'UPDATE_MEMORY_GOAL': {
        const labelText = action.payload?.value;
        if (labelText) {
          this.state.memory.objective = labelText;
        }
        break;
      }

      case 'TRIGGER_PLUGIN': {
        // Handled primarily by active registrations in plugins lifecycle
        break;
      }

      case 'CLEAR_HISTORY': {
        this.replayEngine.clear();
        this.replayEngine.pushSnapshot(this.state, undefined, "Cleared timelines");
        break;
      }

      default:
        // System actions may dispatch through plugins independently
        break;
    }
  }

  // Meta Evolution Layer Public Methods

  public getMetaCortex() {
    return this.metaCortex;
  }

  public getCognitivePressure() {
    return this.cognitivePressure;
  }

  public getRecursiveEvolution() {
    return this.recursiveEvolution;
  }

  public getRealityConstraints() {
    return this.realityConstraints;
  }

  public getTemporalConsciousness() {
    return this.temporalConsciousness;
  }

  public getRuntimeRegulation() {
    return this.runtimeRegulation;
  }

  public getExistencePersistence() {
    return this.existencePersistence;
  }

  public runMetaCycle() {
    this.metaCortex.selfObserve(this.state);
    this.metaCortex.selfReason(this.state);
    this.cognitivePressure.assess(this.state);
    this.realityConstraints.maintainCoherence(this.state);
    this.temporalConsciousness.optimizeTimeline(this.state);
    this.runtimeRegulation.balanceGoalConflicts(this.state);
    this.runtimeRegulation.preventRealityOverload(this.state);
    this.logToSystem('Meta Cortex cycle completed');
  }

  // ==================== Core Intelligence Pipeline ====================

  public async generateStoreFromPrompt(prompt: string): Promise<{ success: boolean; ui: RuntimeNode[] }> {
    this.logToSystem(`Starting store generation from prompt: "${prompt.substring(0, 50)}..."`);

    try {
      // STEP 1: Intent Engine - 理解用户意图
      this.logToSystem('STEP 1: Analyzing intent...');
      const intent = await this.intentEngine.analyze(prompt);
      this.state.currentIntent = intent;
      this.logToSystem(`Intent extracted: ${intent.brandStyle} ${intent.industry}`);

      if (!intent.simpleIntent) {
        throw new Error('Simple intent not extracted');
      }

      // STEP 2: Identity Vector - 生成品牌人格向量
      this.logToSystem('STEP 2: Generating identity vector...');
      const identity = this.identityVector.generate(intent.simpleIntent);
      this.logToSystem(`Identity vector generated: luxury=${identity.luxury.toFixed(2)}, authority=${identity.authority.toFixed(2)}`);

      // STEP 3: Reality Blueprint - 生成商业现实蓝图
      this.logToSystem('STEP 3: Generating reality blueprint...');
      const blueprint = this.realityBlueprint.generate(intent.simpleIntent, identity);
      this.logToSystem('Blueprint generated');

      // STEP 4: Projection Compiler - 编译成 Projection Tree
      this.logToSystem('STEP 4: Compiling projection tree...');
      const projections = this.projectionCompiler.compile(blueprint, identity, intent.simpleIntent);
      this.logToSystem(`Projection tree compiled: ${projections.length} nodes`);

      // STEP 5: Convert to Runtime UI nodes
      this.logToSystem('STEP 5: Generating UI...');
      const uiNodes = this.projectionCompiler.projectionToRuntime(projections);

      // Update state
      this.state.ui = uiNodes;
      this.state.currentIdentity = {
        id: `identity_${Date.now()}`,
        name: 'Generated Brand',
        archetype: 'The Creator',
        tone: intent.simpleIntent.brandTone,
        aesthetic: intent.simpleIntent.style,
        colorPalette: [],
        typography: 'system-ui',
        values: [],
        voice: ''
      };
      this.state.currentBlueprint = {
        id: `blueprint_${Date.now()}`,
        intent,
        identity: this.state.currentIdentity,
        productUniverse: { categories: [], heroProducts: [], pricingStrategy: '', inventoryType: '' },
        userJourney: { awareness: [], consideration: [], conversion: [], retention: [] },
        conversionStrategy: { primaryCTA: '', secondaryCTAs: [], socialProof: [], urgencyTriggers: [] },
        storeStructure: [],
        commerceLogic: [],
        evolutionCapabilities: []
      };

      this.logToSystem('Store generation complete!');

      // Emit event
      this.events.emit('commit', this.state, []);

      return { success: true, ui: uiNodes };

    } catch (error) {
      this.logToSystem(`Error generating store: ${error}`);
      return { success: false, ui: this.state.ui };
    }
  }

  public getIntentEngine() {
    return this.intentEngine;
  }

  public getIdentityVectorSystem() {
    return this.identityVector;
  }

  public getRealityBlueprintGenerator() {
    return this.realityBlueprint;
  }

  public getProjectionCompiler() {
    return this.projectionCompiler;
  }

  // ==================== Reality State Graph System ====================

  public getRealityStateEngine() {
    return this.realityStateEngine;
  }

  public getStateMutationEngine() {
    return this.stateMutationEngine;
  }

  public getStateDiffEngine() {
    return this.stateDiffEngine;
  }

  public getMemoryGraph() {
    return this.memoryGraph;
  }

  public getRealitySynchronization() {
    return this.realitySync;
  }

  public getRealityStateGraph() {
    return this.realityStateEngine.getGraph();
  }

  public async runRealityCycle(): Promise<void> {
    this.logToSystem('Starting Reality Cycle...');

    const graph = this.realityStateEngine.getGraph();

    const mutations = this.stateMutationEngine.autoMutate(graph);
    if (mutations.length > 0) {
      this.logToSystem(`Auto-mutations detected: ${mutations.length}`);
      mutations.forEach(mutation => {
        this.stateMutationEngine.applyMutation(mutation);
        this.realityStateEngine.updateNode(mutation.targetNode, mutation.newValue);
        this.memoryGraph.recordEvolution(
          mutation.type,
          mutation.newValue > mutation.oldValue ? 'positive' : 'neutral'
        );
      });
    }

    this.stateDiffEngine.trackMetricOverTime('trustScore', graph.trustScore);
    this.stateDiffEngine.trackMetricOverTime('conversionPressure', graph.conversionPressure);
    this.stateDiffEngine.trackMetricOverTime('emotionalWeight', graph.emotionalWeight);

    await this.realitySync.syncState(this.realityStateEngine.getGraph());

    this.logToSystem('Reality Cycle complete');
  }

  public updateTrustScore(newScore: number): void {
    this.realityStateEngine.updateTrustScore(newScore);
  }

  public updateConversionPressure(pressure: number): void {
    this.realityStateEngine.updateConversionPressure(pressure);
  }

  public updateEmotionalWeight(weight: number): void {
    this.realityStateEngine.updateEmotionalWeight(weight);
  }

  public recordMemory(type: string, content: any): void {
    this.memoryGraph.addEntry({
      type: type as any,
      content,
      timestamp: Date.now(),
      relevanceScore: 0.8
    });
  }

  public getMemoryPreferences() {
    return this.memoryGraph.getGraph().preferences;
  }

  public getEvolutionHistory() {
    return this.memoryGraph.getEvolutionHistory();
  }

  // ==================== Brand Intelligence & Aesthetic Engine ====================

  public getBrandDNAEngine() {
    return this.brandDNAEngine;
  }

  public getAestheticEngine() {
    return this.aestheticEngine;
  }

  public getLayoutIntelligence() {
    return this.layoutIntelligence;
  }

  public getConversionPsychology() {
    return this.conversionPsychology;
  }

  public getIndustryCognition() {
    return this.industryCognition;
  }

  public getStoreIntelligence() {
    return this.storeIntelligence;
  }

  public async generatePremiumStore(prompt: string): Promise<{
    success: boolean;
    brandDNA: any;
    industryProfile: any;
    aestheticRules: any;
    layoutPlan: any;
    storeSections: any[];
    psychologyModel: any;
    ui: any[];
  }> {
    this.logToSystem(`Generating PREMIUM store from: "${prompt.substring(0, 50)}..."`);

    try {
      // STEP 1: Industry Cognition
      this.logToSystem('STEP 1: Analyzing Industry...');
      const industryProfile = this.industryCognition.analyzeIndustry(prompt);
      this.logToSystem(`Industry: ${industryProfile.type}, Subtype: ${industryProfile.subtype}`);

      // STEP 2: Generate Brand DNA
      this.logToSystem('STEP 2: Generating Brand DNA...');
      const brandDNA = await this.brandDNAEngine.generateDNA(prompt);
      this.logToSystem(`Brand DNA: ${brandDNA.name}, Archetype: ${brandDNA.archetype}`);

      // STEP 3: Generate Aesthetic Rules
      this.logToSystem('STEP 3: Generating Aesthetic Rules...');
      const aestheticRules = this.aestheticEngine.generateRules(brandDNA);

      // STEP 4: Generate Layout Plan
      this.logToSystem('STEP 4: Generating Layout Plan...');
      const layoutPlan = this.layoutIntelligence.generateLayout(brandDNA);

      // STEP 5: Generate Store Sections
      this.logToSystem('STEP 5: Generating Store Sections...');
      const storeSections = this.storeIntelligence.generateStoreSections(brandDNA);

      // STEP 6: Generate Psychology Model
      this.logToSystem('STEP 6: Generating Conversion Psychology...');
      const psychologyModel = this.conversionPsychology.generateModel(brandDNA);

      // STEP 7: Run the regular store generation
      this.logToSystem('STEP 7: Generating UI...');
      const storeResult = await this.generateStoreFromPrompt(prompt);

      this.logToSystem('✅ PREMIUM store generation complete!');

      return {
        success: true,
        brandDNA,
        industryProfile,
        aestheticRules,
        layoutPlan,
        storeSections,
        psychologyModel,
        ui: storeResult.ui
      };

    } catch (error) {
      this.logToSystem(`Error generating premium store: ${error}`);
      return {
        success: false,
        brandDNA: null,
        industryProfile: null,
        aestheticRules: null,
        layoutPlan: null,
        storeSections: [],
        psychologyModel: null,
        ui: this.state.ui
      };
    }
  }
}
