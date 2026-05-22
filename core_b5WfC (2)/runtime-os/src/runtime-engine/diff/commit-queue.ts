import { DiffOperation } from '../types/schema';

/**
 * Commits queue managing AST patches sequence
 */
export class CommitQueue {
  private queue: DiffOperation[] = [];

  public enqueue(ops: DiffOperation[]) {
    this.queue.push(...ops);
  }

  public flush(): DiffOperation[] {
    const active = [...this.queue];
    this.queue = [];
    return active;
  }

  public size(): number {
    return this.queue.length;
  }
}
