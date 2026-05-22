import { RuntimeAction } from '../types/action';

export interface ScheduledTask {
  id: string;
  action: RuntimeAction;
  priority: 'critical' | 'normal' | 'low';
  executeAt: number;
}

/**
 * Priorities queue scheduler
 */
export class RuntimeScheduler {
  private queue: ScheduledTask[] = [];

  public schedule(action: RuntimeAction, priority: 'critical' | 'normal' | 'low' = 'normal', delayMs: number = 0): string {
    const id = "task_" + Math.random().toString(36).substring(2, 7);
    this.queue.push({
      id,
      action,
      priority,
      executeAt: Date.now() + delayMs
    });
    this.sortQueue();
    return id;
  }

  public extractReadyTasks(): RuntimeAction[] {
    const now = Date.now();
    const ready: ScheduledTask[] = [];
    const remaining: ScheduledTask[] = [];

    for (const task of this.queue) {
      if (task.executeAt <= now) {
        ready.push(task);
      } else {
        remaining.push(task);
      }
    }

    this.queue = remaining;
    return ready.map(t => t.action);
  }

  public getPendingTasks(): ScheduledTask[] {
    return this.queue;
  }

  public clear(): void {
    this.queue = [];
  }

  private sortQueue() {
    const priorityWeights = { critical: 3, normal: 2, low: 1 };
    this.queue.sort((a, b) => {
      const wa = priorityWeights[a.priority];
      const wb = priorityWeights[b.priority];
      if (wa !== wb) return wb - wa;
      return a.executeAt - b.executeAt;
    });
  }
}
