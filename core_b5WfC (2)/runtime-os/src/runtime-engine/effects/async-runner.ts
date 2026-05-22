import { EffectTrigger } from '../types/runtime';

/**
 * Run asynchronous non-blocking task runners
 */
export class AsyncRunner {
  
  public static async runTask(trigger: EffectTrigger, logFn: (msg: string) => void): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        logFn(`[Async Runner Task] Completing task [${trigger.type}] for UUID ID: ${trigger.id.substring(0, 5)}`);
        resolve();
      }, 50);
    });
  }
}
