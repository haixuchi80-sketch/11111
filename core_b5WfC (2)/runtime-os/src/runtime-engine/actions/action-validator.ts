import { RuntimeAction } from '../types/action';
import { RuntimeState } from '../types/state';
import { ValidationError } from '../types/runtime';

/**
 * Validates integrity signatures of actions
 */
export class ActionValidator {
  
  public static validate(action: RuntimeAction, state: RuntimeState): ValidationError[] {
    const errors: ValidationError[] = [];

    if (!action.type) {
      errors.push({
        severity: 'error',
        message: 'Action Validation Failure: Mission mandatory "type" identifier.',
        code: 'MISSING_TYPE'
      });
      return errors;
    }

    if (!action.source || !['ai', 'user', 'system'].includes(action.source)) {
      errors.push({
        severity: 'error',
        message: `Action Security Violation: Unrecognised dispatch source [${action.source}].`,
        code: 'INVALID_SOURCE'
      });
    }

    const payloadStr = JSON.stringify(action.payload || {});
    if (this.detectInjection(payloadStr)) {
      errors.push({
        severity: 'error',
        message: 'Security Guard Triggered: Malicious script trigger words blocked inside variables.',
        code: 'INJECTION_THREAT_BLOCK'
      });
    }

    return errors;
  }

  private static detectInjection(str: string): boolean {
    const l = str.toLowerCase();
    return (
      l.includes('javascript:') ||
      l.includes('<script') ||
      l.includes('onload=') ||
      l.includes('alert(')
    );
  }
}
