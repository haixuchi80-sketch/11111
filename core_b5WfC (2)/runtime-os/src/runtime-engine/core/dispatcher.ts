import { RuntimeAction, ActionType } from '../types/action';
import { RuntimeState } from '../types/state';
import { ValidationError, DiffOperation } from '../types/runtime';
import { ActionMiddleware } from '../actions/middleware';
import { ActionReducer } from '../actions/reducers';
import { SchemaEngine } from '../schema/schema-engine';
import { DiffEngine } from '../diff/diff-engine';
import { EventBus } from '../events/event-bus';
import { EffectEngine } from '../effects/effect-engine';
import { ReplayEngine } from '../state/replay';
import { RuntimeStore } from '../state/state-store';
import { PluginRuntime } from '../plugins/plugin-runtime';
import { ActionParser } from '../actions/action-parser';

/**
 * Supreme Dispatcher Core orchestrating the entire Action transactional life-cycle
 */
export class RuntimeDispatcher {
  private store: RuntimeStore;
  private schemaEngine: SchemaEngine;
  private eventBus: EventBus;
  private middlewareStack: ActionMiddleware = new ActionMiddleware();
  private effectsStack: EffectEngine;
  private replaySystem: ReplayEngine;
  private pluginRuntime: PluginRuntime;
  private logCallback: (msg: string) => void;

  constructor(
    store: RuntimeStore,
    schema: SchemaEngine,
    bus: EventBus,
    replay: ReplayEngine,
    plugins: PluginRuntime,
    logger: (msg: string) => void
  ) {
    this.store = store;
    this.schemaEngine = schema;
    this.eventBus = bus;
    this.replaySystem = replay;
    this.pluginRuntime = plugins;
    this.logCallback = logger;
    
    this.effectsStack = new EffectEngine(logger);
  }

  public async handle(rawAction: Partial<RuntimeAction>): Promise<{ success: boolean; errors: ValidationError[]; patches: DiffOperation[] }> {
    const action = ActionParser.parse(rawAction);
    this.logCallback(`Dispatcher Transaction: Initiating action workflow for "${action.type}" via source [${action.source}]`);

    const currentState = this.store.getSnapshot();

    // 1. Run Middleware Filters and Parameter Validations
    const { errors, status } = this.middlewareStack.process(action, currentState);
    
    // Audit warning list and custom third-party integrations checks
    const pluginWarnings = this.pluginRuntime.executeMiddleware(action, currentState);
    const cumulativeErrors = [...errors, ...pluginWarnings];
    const criticalExceptions = cumulativeErrors.filter(e => e.severity === 'error');

    if (criticalExceptions.length > 0) {
      this.logCallback(`Dispatcher Violation Checkpoint: Halted action [${action.type}] because of fatal security policy limits.`);
      cumulativeErrors.forEach(err => this.eventBus.emit('warning', err));
      return { success: false, errors: cumulativeErrors, patches: [] };
    }

    const previousStateCopy = JSON.parse(JSON.stringify(currentState));

    try {
      // 2. Execute Pure Reducer Transitions
      let transitionedState = ActionReducer.reduce(currentState, action);

      // Execute plugins state transition adjusters
      this.pluginRuntime.executeReducers(transitionedState, action);

      // 3. Schema Dynamic Values computation
      const updatedSchema = this.schemaEngine.compute(transitionedState);
      transitionedState.ui = updatedSchema.nodes;

      // 4. AST Diff Operations Calculations
      const diffOperations = DiffEngine.diff(previousStateCopy.ui, transitionedState.ui);

      // Update counters
      transitionedState.session.actionsCounter++;
      transitionedState.session.lastActiveTime = Date.now();

      // Commit State to Snapshot Memory store
      this.store.forceSetState(transitionedState);

      // 5. Append checkpoint to Snap Replay Timeline
      this.replaySystem.pushSnapshot(
        transitionedState,
        action,
        action.meta?.reasoning || `Resolved complete Action lifecycle for type [${action.type}]`
      );

      // 6. Handle Plugin Side-Effects Generation
      const extEffects = this.pluginRuntime.executeEffects(action, transitionedState);
      extEffects.forEach(fx => this.effectsStack.queue(fx));

      // Trigger automatic telemetries side effects
      this.effectsStack.queue({
        id: "fx_analytics_" + Math.random().toString(36).substring(2, 6),
        type: "analytics_ping",
        payload: { sessionId: transitionedState.session.sessionId },
        status: "pending"
      });

      // Flush Side-Effects Queue asynchronously
      await this.effectsStack.run();

      // 7. Broadcast transactional state committing to observers
      this.eventBus.emit('commit', transitionedState, diffOperations);

      this.logCallback(`Transaction committed smoothly. Calculated visual AST difference metrics count: ${diffOperations.length}`);

      return { success: true, errors: cumulativeErrors, patches: diffOperations };

    } catch (err: any) {
      this.logCallback(`Dispatcher Panic Error rollback: Fallback transaction achieved. Error description: ${err.message}`);
      this.store.forceSetState(previousStateCopy);

      return {
        success: false,
        errors: [{ severity: 'error', message: `Reducer failure rollback: ${err.message}`, code: 'REDUCER_EXCEPTION' }],
        patches: []
      };
    }
  }

  public getMiddlewareLogs() {
    return this.middlewareStack.getLogs();
  }
}
