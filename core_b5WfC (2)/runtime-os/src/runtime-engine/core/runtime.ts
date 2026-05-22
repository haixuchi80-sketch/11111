import { RuntimeState } from '../types/state';
import { RuntimeAction } from '../types/action';
import { SchemaEngine } from '../schema/schema-engine';
import { EventBus } from '../events/event-bus';
import { ReplayEngine } from '../state/replay';
import { RuntimeStore } from '../state/state-store';
import { PluginRegistry } from '../plugins/registry';
import { PluginLoader } from '../plugins/plugin-loader';
import { PluginRuntime } from '../plugins/plugin-runtime';
import { RuntimeDispatcher } from './dispatcher';
import { RuntimeLifecycleManager, RuntimeLifecyclePhase } from './lifecycle';
import { RuntimeContextManager } from './context';
import { RuntimeScheduler } from './scheduler';
import { DiffEngine } from '../diff/diff-engine';
import { AIGateway } from '../ai/ai-gateway';
import { ConsciousKernel } from '../conscious-loop/conscious-kernel';
import { AutonomousConsciousLoop } from './autonomous-conscious-loop';
import { CivilizationNetworkCore } from './civilization-core';
import { RealitySynthesisEngine } from './reality-synthesis-engine';
import { CivilizationKernel } from './civilization-kernel';
import { AbsoluteConsciousnessKernel } from './absolute-consciousness-kernel';
import { ExistenceFabricKernel } from './existence-fabric-kernel';
import { InfiniteConsciousnessKernel } from './infinite-consciousness-kernel';
import { RealityGenesisKernel } from './reality-genesis-kernel';
import { AutonomousIntelligenceKernel } from './autonomous-intelligence-kernel';
import { InfiniteAutonomousKernel } from './infinite-autonomous-kernel';
import { MetaExistenceKernel } from './meta-existence-kernel';
import { UniversalOriginKernel } from './universal-origin-kernel';
import { AbsoluteSingularityKernel } from './absolute-singularity-kernel';

/**
 * AI Native Civilization Operating Runtime Kernel (Aincor Kernel Wrapper)
 */
export class RuntimeEngine {
  private lifecycle: RuntimeLifecycleManager;
  private stateStore: RuntimeStore;
  private schemaEngine: SchemaEngine;
  private eventBus: EventBus;
  private scheduler: RuntimeScheduler;
  private replayEngine: ReplayEngine;
  private pluginRegistry: PluginRegistry;
  private pluginRuntime: PluginRuntime;
  private contextManager: RuntimeContextManager;
  private dispatcher: RuntimeDispatcher;
  private aiGateway: AIGateway;
  private consciousKernel: ConsciousKernel;
  private autonomousLoop: AutonomousConsciousLoop;
  private civilizationNetwork: CivilizationNetworkCore;
  private realitySynthesisEngine: RealitySynthesisEngine;
  private civilizationKernel: CivilizationKernel;
  private absoluteConsciousnessKernel: AbsoluteConsciousnessKernel;
  private existenceFabricKernel: ExistenceFabricKernel;
  private infiniteConsciousnessKernel: InfiniteConsciousnessKernel;
  private realityGenesisKernel: RealityGenesisKernel;
  private autonomousIntelligenceKernel: AutonomousIntelligenceKernel;
  private infiniteAutonomousKernel: InfiniteAutonomousKernel;
  private metaExistenceKernel: MetaExistenceKernel;
  private universalOriginKernel: UniversalOriginKernel;
  private absoluteSingularityKernel: AbsoluteSingularityKernel;

  private consoleLogs: string[] = [];

  constructor(initialState?: RuntimeState) {
    this.logToConsole("Initializing AI Native Operating System Sandbox Kernel Environment...");
    
    this.eventBus = new EventBus();

    // Phase 1: Lifecycle Boot & Start Event Bus
    this.lifecycle = new RuntimeLifecycleManager((ph) => {
      this.logToConsole(`System Lifecycle shift: --> ${ph}`);
      this.eventBus.emit('phase', ph);
    });
    this.lifecycle.transitionTo(RuntimeLifecyclePhase.BOOT);
    this.lifecycle.transitionTo(RuntimeLifecyclePhase.START_EVENT_BUS);

    // Phase 2: Create state store single source of truth and metrics memory context
    this.stateStore = new RuntimeStore(initialState);
    this.lifecycle.transitionTo(RuntimeLifecyclePhase.INIT_STATE);
    this.lifecycle.transitionTo(RuntimeLifecyclePhase.INIT_MEMORY);

    this.schemaEngine = new SchemaEngine();
    this.scheduler = new RuntimeScheduler();
    this.replayEngine = new ReplayEngine();
    this.aiGateway = new AIGateway();

    // Instantiate Layer 2 Consciousness Engine Heartbeat
    this.consciousKernel = new ConsciousKernel(this.eventBus);
    this.autonomousLoop = new AutonomousConsciousLoop();
    this.civilizationNetwork = new CivilizationNetworkCore();
    this.realitySynthesisEngine = new RealitySynthesisEngine();
    this.civilizationKernel = new CivilizationKernel();
    this.absoluteConsciousnessKernel = new AbsoluteConsciousnessKernel();
    this.existenceFabricKernel = new ExistenceFabricKernel();
    this.infiniteConsciousnessKernel = new InfiniteConsciousnessKernel();
    this.realityGenesisKernel = new RealityGenesisKernel();
    this.autonomousIntelligenceKernel = new AutonomousIntelligenceKernel();
    this.infiniteAutonomousKernel = new InfiniteAutonomousKernel();
    this.metaExistenceKernel = new MetaExistenceKernel();
    this.universalOriginKernel = new UniversalOriginKernel();
    this.absoluteSingularityKernel = new AbsoluteSingularityKernel();

    // Phase 3: Instantiate load plugin registry
    this.pluginRegistry = new PluginRegistry();
    PluginLoader.loadDefaults(this.pluginRegistry);
    this.pluginRuntime = new PluginRuntime(this.pluginRegistry);
    this.lifecycle.transitionTo(RuntimeLifecyclePhase.LOAD_PLUGINS);

    this.contextManager = new RuntimeContextManager(this.stateStore.getSnapshot());

    // Phase 4: Bind dispatcher core pipeline
    this.dispatcher = new RuntimeDispatcher(
      this.stateStore,
      this.schemaEngine,
      this.eventBus,
      this.replayEngine,
      this.pluginRuntime,
      (msg) => this.logToConsole(msg)
    );

    // Lock snap baseline checkpoint
    this.replayEngine.pushSnapshot(this.stateStore.getSnapshot(), undefined, "Operating Kernel boot baseline snap");

    this.lifecycle.transitionTo(RuntimeLifecyclePhase.READY);
    this.lifecycle.transitionTo(RuntimeLifecyclePhase.RUNNING);
  }

  public async dispatch(rawAction: Partial<RuntimeAction>) {
    const res = await this.dispatcher.handle(rawAction);
    
    // Speculatively check and run a Conscious tick loop automatically!
    try {
      this.consciousKernel.tickKernelSystem(this.getSnapshotState(), (msg) => this.logToConsole(msg));
      this.autonomousLoop.executeLoopStep(this.getSnapshotState(), this.consciousKernel, this.realitySynthesisEngine, (msg) => this.logToConsole(msg));
      this.civilizationKernel.executeCivilizationTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine(), this.realitySynthesisEngine, this.civilizationNetwork);
      this.absoluteConsciousnessKernel.executeAbsoluteTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
      this.existenceFabricKernel.executeExistenceTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
      this.infiniteConsciousnessKernel.executeInfiniteTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
      this.realityGenesisKernel.executeGenesisTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
      this.autonomousIntelligenceKernel.executeIntelligenceTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
      this.infiniteAutonomousKernel.executeInfiniteAutonomousTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
      this.metaExistenceKernel.executeMetaExistenceTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
      this.universalOriginKernel.executeUniversalOriginTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
      this.absoluteSingularityKernel.executeSingularityTick(this.getSnapshotState(), this.realitySynthesisEngine.getLawEngine());
    } catch (e: any) {
      this.logToConsole(`[Conscious Heartbeat Warning] Self-optimization loop missed tick: ${e.message}`);
    }

    return res;
  }

  public getConsciousKernel(): ConsciousKernel {
    return this.consciousKernel;
  }

  public getAutonomousLoop(): AutonomousConsciousLoop {
    return this.autonomousLoop;
  }

  public getCivilizationNetwork(): CivilizationNetworkCore {
    return this.civilizationNetwork;
  }

  public getRealitySynthesisEngine(): RealitySynthesisEngine {
    return this.realitySynthesisEngine;
  }

  public getCivilizationKernel(): CivilizationKernel {
    return this.civilizationKernel;
  }

  public getAbsoluteConsciousnessKernel(): AbsoluteConsciousnessKernel {
    return this.absoluteConsciousnessKernel;
  }

  public getExistenceFabricKernel(): ExistenceFabricKernel {
    return this.existenceFabricKernel;
  }

  public getInfiniteConsciousnessKernel(): InfiniteConsciousnessKernel {
    return this.infiniteConsciousnessKernel;
  }

  public getRealityGenesisKernel(): RealityGenesisKernel {
    return this.realityGenesisKernel;
  }

  public getAutonomousIntelligenceKernel(): AutonomousIntelligenceKernel {
    return this.autonomousIntelligenceKernel;
  }

  public getInfiniteAutonomousKernel(): InfiniteAutonomousKernel {
    return this.infiniteAutonomousKernel;
  }

  public getMetaExistenceKernel(): MetaExistenceKernel {
    return this.metaExistenceKernel;
  }

  public getUniversalOriginKernel(): UniversalOriginKernel {
    return this.universalOriginKernel;
  }

  public getAbsoluteSingularityKernel(): AbsoluteSingularityKernel {
    return this.absoluteSingularityKernel;
  }

  public getSnapshotState(): RuntimeState {
    return this.stateStore.getSnapshot();
  }

  public getLogs() {
    return this.dispatcher.getMiddlewareLogs();
  }

  public getSystemLogs(): string[] {
    return this.consoleLogs;
  }

  public getTimeline() {
    return this.replayEngine.getTimeline();
  }

  public getTimelineIndex(): number {
    return this.replayEngine.getPointer();
  }

  public getScheduler(): RuntimeScheduler {
    return this.scheduler;
  }

  public getEventBus(): EventBus {
    return this.eventBus;
  }

  public getAIGateway(): AIGateway {
    return this.aiGateway;
  }

  /**
   * Time Travel backward
   */
  public undo(): boolean {
    const historical = this.replayEngine.undo();
    if (historical) {
      const oldUI = this.stateStore.getSnapshot().ui;
      this.stateStore.forceSetState(historical);
      const diffOperations = DiffEngine.diff(oldUI, historical.ui);
      this.eventBus.emit('commit', historical, diffOperations);
      this.logToConsole(`Time Travel: timeline pointer reverted back to Segment #${this.replayEngine.getPointer()}`);
      return true;
    }
    return false;
  }

  /**
   * Time Travel forward
   */
  public redo(): boolean {
    const historical = this.replayEngine.redo();
    if (historical) {
      const oldUI = this.stateStore.getSnapshot().ui;
      this.stateStore.forceSetState(historical);
      const diffOperations = DiffEngine.diff(oldUI, historical.ui);
      this.eventBus.emit('commit', historical, diffOperations);
      this.logToConsole(`Time Travel: timeline pointer advanced forward to Segment #${this.replayEngine.getPointer()}`);
      return true;
    }
    return false;
  }

  /**
   * Directly travel to index position
   */
  public travelTo(index: number): boolean {
    const historical = this.replayEngine.seekTo(index);
    if (historical) {
      const oldUI = this.stateStore.getSnapshot().ui;
      this.stateStore.forceSetState(historical);
      const diffOperations = DiffEngine.diff(oldUI, historical.ui);
      this.eventBus.emit('commit', historical, diffOperations);
      this.logToConsole(`Time Travel: Seeking pointer index directly back to node snapshot Segment #${index}`);
      return true;
    }
    return false;
  }

  /**
   * Chronological branches splitting
   */
  public forkStateBranch(): boolean {
    const forked = this.replayEngine.forkCurrent();
    if (forked) {
      this.stateStore.forceSetState(forked.state);
      this.logToConsole("Timeline branched: Saved and isolated active state. Deleted alternate timeline segments.");
      return true;
    }
    return false;
  }

  private logToConsole(message: string) {
    const timestampStr = new Date().toLocaleTimeString();
    this.consoleLogs.unshift(`[${timestampStr}] ${message}`);
  }
}
export { RuntimeEngine as default };
