import { EffectTrigger } from '../types/runtime';
import { EffectQueue } from './effect-queue';
import { AsyncRunner } from './async-runner';

/**
 * Orchestrating Engine executing side-effects cleanly
 */
export class EffectEngine {
  private queueInstance: EffectQueue = new EffectQueue();
  private logger: (msg: string) => void;

  constructor(loggerCb: (msg: string) => void) {
    this.logger = loggerCb;
  }

  public queue(trigger: EffectTrigger) {
    this.queueInstance.enqueue(trigger);
  }

  public async run() {
    const active = this.queueInstance.flushPending();
    for (const item of active) {
      item.status = 'executing';
      this.logger(`[Effect Engine] Dispatching side-effect [${item.type}]...`);
      
      try {
        await AsyncRunner.runTask(item, this.logger);
        item.status = 'completed';
      } catch (e: any) {
        item.status = 'failed';
        this.logger(`[Effect Engine Error] Critical drop on [${item.type}]: ${e.message}`);
      }
    }
  }
}
