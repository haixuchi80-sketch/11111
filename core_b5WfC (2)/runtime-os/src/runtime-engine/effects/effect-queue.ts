import { EffectTrigger } from '../types/runtime';

/**
 * Direct FIFO effects queue
 */
export class EffectQueue {
  private queue: EffectTrigger[] = [];

  public enqueue(trigger: EffectTrigger) {
    this.queue.push({
      ...trigger,
      status: 'pending'
    });
  }

  public flushPending(): EffectTrigger[] {
    const list = [...this.queue];
    this.queue = [];
    return list;
  }

  public size(): number {
    return this.queue.length;
  }
}
