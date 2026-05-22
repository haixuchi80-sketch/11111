import { RuntimeAction, RuntimeState, ValidationError } from '../types/runtime';

/**
 * Validation Layer Engine
 * Evaluates actions in parallel through strict guard layers
 */
export class RuntimeValidator {
  
  public static validate(action: RuntimeAction, state: RuntimeState): ValidationError[] {
    const errors: ValidationError[] = [];

    // Rule 1: Structural type safety
    if (!action.type) {
      errors.push({
        severity: 'error',
        message: 'Action fails strict dispatch: Missing mandatory string "type" identifier.',
        code: 'MISSING_TYPE'
      });
      return errors;
    }

    if (!action.source || !['ai', 'user', 'system'].includes(action.source)) {
      errors.push({
        severity: 'error',
        message: 'Action fails security compliance: Invalid or unregistered dispatch "source".',
        code: 'INVALID_SOURCE'
      });
    }

    // Rule 2: Anti-script injection & Sanitization triggers
    const payloadStr = JSON.stringify(action.payload || {});
    if (this.detectMaliciousContent(payloadStr)) {
      errors.push({
        severity: 'error',
        message: 'Security Violation: Detected forbidden malicious injection cues (<script>, javascript:, alert()). Action blocked by kernel firewalls.',
        code: 'SECURITY_EXPLOIT_GUARD'
      });
    }

    // Rule 3: Coordinate existence check for updates and prunes
    if (action.type === 'UPDATE_NODE' || action.type === 'DELETE_NODE') {
      const targetId = action.payload?.nodeId || action.payload?.target;
      if (!targetId) {
        errors.push({
          severity: 'error',
          message: `Action mapping fault: Node coordination "${action.type}" requires a targeted element "nodeId".`,
          code: 'MISSING_TARGET_COORDINATE'
        });
      } else {
        const found = this.containsNodeIdRecursive(state.ui, targetId);
        if (!found) {
          errors.push({
            severity: 'error',
            message: `AST Context Fault: Reference target [${targetId}] is missing inside active UI declarative layout structure.`,
            code: 'REFERENTIAL_INTEGRITY_VIOLATION',
            targetId: targetId
          });
        }
      }
    }

    // Rule 4: System Layout warning thresholds (Grid limits)
    if (action.type === 'CREATE_NODE') {
      const newNode = action.payload?.node;
      if (newNode?.type === 'grid' && newNode?.children && newNode.children.length > 12) {
        errors.push({
          severity: 'warning',
          message: 'Optimization Warning: Grid layout spans more than 12 structural columns. Adaptive reflow columns may overflow visually on smaller viewports.',
          code: 'LAYOUT_BOUNDS_WARNING',
          targetId: newNode.id
        });
      }
    }

    return errors;
  }

  private static detectMaliciousContent(text: string): boolean {
    const lower = text.toLowerCase();
    return (
      lower.includes('<script') ||
      lower.includes('javascript:') ||
      lower.includes('onload=') ||
      lower.includes('onerror=') ||
      lower.includes('eval(') ||
      lower.includes('alert(')
    );
  }

  private static containsNodeIdRecursive(nodes: any[], targetId: string): boolean {
    for (const node of nodes) {
      if (node.id === targetId) return true;
      if (node.children && Array.isArray(node.children) && node.children.length > 0) {
        const found = this.containsNodeIdRecursive(node.children, targetId);
        if (found) return true;
      }
    }
    return false;
  }
}
