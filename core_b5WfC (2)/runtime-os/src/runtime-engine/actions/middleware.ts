import { RuntimeAction } from '../types/action';
import { RuntimeState } from '../types/state';
import { MiddlewareLog, ValidationError } from '../types/runtime';
import { ActionValidator } from './action-validator';

/**
 * Filter middleware layer executing validations and authorization rules
 */
export class ActionMiddleware {
  private logs: MiddlewareLog[] = [];

  public process(action: RuntimeAction, state: RuntimeState): { errors: ValidationError[]; status: 'passed' | 'blocked' } {
    const errors = ActionValidator.validate(action, state);
    const hasError = errors.some(e => e.severity === 'error');

    const log: MiddlewareLog = {
      timestamp: Date.now(),
      actionId: action.id,
      actionType: action.type,
      source: action.source,
      status: hasError ? 'blocked' : 'passed',
      reason: errors.length > 0 ? errors.map(e => e.message).join(' ; ') : 'Passed structural and security filter layers smoothly.'
    };
    
    this.logs.unshift(log);
    return {
      errors,
      status: hasError ? 'blocked' : 'passed'
    };
  }

  public getLogs(): MiddlewareLog[] {
    return this.logs;
  }
}
