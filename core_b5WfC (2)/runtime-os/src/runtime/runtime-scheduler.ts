import { RuntimeAction } from '../types/runtime';

export interface ScheduledTask {
  id: string;
  action: RuntimeAction;
  priority: 'critical' | 'normal' | 'low';
  executeAt: number;
  attempts: number;
  maxAttempts: number;
}

/**
 * Priority and Deferred Task Scheduler Engine
 */
export class RuntimeScheduler {
  private queue: ScheduledTask[] = [];

  /**
   * Schedules an upcoming action based on priorities
   */
  public schedule(action: RuntimeAction, priority: 'critical' | 'normal' | 'low' = 'normal', delayMs: number = 0): string {
    const id = "task_" + Math.random().toString(36).substring(2, 6);
    this.queue.push({
      id: id,
      action: action,
      priority: priority,
      executeAt: Date.now() + delayMs,
      attempts: 0,
      maxAttempts: 3
    });
    
    // Sort by priority (critical > normal > low) then executeAt
    this.sortQueue();
    return id;
  }

  /**
   * Grabs all ready tasks and returns them while filtering the queue
   */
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
    const priorityWeight = { critical: 3, normal: 2, low: 1 };
    this.queue.sort((a, b) => {
      const wa = priorityWeight[a.priority] || 0;
      const wb = priorityWeight[b.priority] || 0;
      if (wa !== wb) {
        return wb - wa; // Highest priority first
      }
      return a.executeAt - b.executeAt; // Sooner first
    });
  }
}
