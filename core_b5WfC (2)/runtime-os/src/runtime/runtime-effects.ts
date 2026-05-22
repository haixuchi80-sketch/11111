import { EffectTrigger, RuntimeState } from '../types/runtime';

/**
 * Side-Effect Executor Queue
 * Dispatches network analytics, notifications, or animations safely outside pure State reducers
 */
export class RuntimeEffectsEngine {
  private effectQueue: EffectTrigger[] = [];
  private onLog: (msg: string) => void = () => {};

  constructor(loggingCb?: (msg: string) => void) {
    if (loggingCb) this.onLog = loggingCb;
  }

  /**
   * Enqueues a side-effect to occur following state commits
   */
  public enqueue(trigger: EffectTrigger) {
    this.effectQueue.push({ ...trigger, status: 'pending' });
  }

  /**
   * Run and flush all pending non-blocking side effects
   */
  public async executePending(updateStateFn: (path: string, val: any) => void): Promise<void> {
    const active = [...this.effectQueue];
    this.effectQueue = [];

    for (const fx of active) {
      this.onLog(`[Effect Executor] Initiating side-effect [${fx.type}] (UUID: ${fx.id.substring(0,6)})`);
      fx.status = 'executing';

      try {
        switch (fx.type) {
          case 'notify':
            // Render interactive notification logs inside browser console
            this.onLog(`[User Notice Service] Message broadcast: "${fx.payload.message || 'Complete'}"`);
            break;

          case 'highlight':
            // Highlighting elements by visual triggers
            this.onLog(`[Target Highlight Service] Direct highlight triggered on Node [${fx.payload.nodeId}]`);
            break;

          case 'analytics_ping':
            // Perform fake analytics telemetries submission
            this.onLog(`[Analytics Metric Agent] Sent metrics to cluster client. ID: ${fx.payload.sessionId}`);
            break;

          case 'plugin_callback':
            this.onLog(`[Plugin Dynamic Hook] Executed third party plugin callback. Component: ${fx.payload.pluginName}`);
            break;

          default:
            this.onLog(`[Unknown Task] Dropped unregistered effect executor type: ${fx.type}`);
        }
        fx.status = 'completed';
      } catch (err: any) {
        fx.status = 'failed';
        this.onLog(`[Effect Fail] Side-effect execution collapsed. Reason: ${err.message}`);
      }
    }
  }
}
