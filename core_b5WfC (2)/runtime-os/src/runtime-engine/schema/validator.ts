import { RuntimeNode } from '../types/schema';
import { ValidationError } from '../types/runtime';

/**
 * Structural schema bounds validator
 */
export class SchemaValidator {
  
  public static validateTree(nodes: RuntimeNode[]): ValidationError[] {
    const errors: ValidationError[] = [];
    this.recursivelyValidate(nodes, 1, errors);
    return errors;
  }

  private static recursivelyValidate(nodes: RuntimeNode[], depth: number, errors: ValidationError[]) {
    if (depth > 15) {
      errors.push({
        severity: 'error',
        message: 'Stack Overflow Guard: Layout has exceeded critical depth of 15 nodes recursive nestings.',
        code: 'DEPTH_LIMIT_EXCEEDED'
      });
      return;
    }

    for (const node of nodes) {
      if (!node.id) {
        errors.push({
          severity: 'error',
          message: 'Malformed AST: Node contains empty or missing "id" parameter.',
          code: 'MISSING_NODE_ID'
        });
      }

      const label = JSON.stringify(node.props || {});
      if (this.containsMaliciousContent(label)) {
        errors.push({
          severity: 'error',
          message: `Security Warning: Dangerous scripts / malicious content identified inside Node [${node.id}] props.`,
          code: 'XSS_EXPLOIT_PREVENTED',
          nodeId: node.id
        });
      }

      if (node.children && node.children.length > 0) {
        this.recursivelyValidate(node.children, depth + 1, errors);
      }
    }
  }

  private static containsMaliciousContent(txt: string): boolean {
    const lower = txt.toLowerCase();
    return (
      lower.includes('<script') ||
      lower.includes('javascript:') ||
      lower.includes('onload=') ||
      lower.includes('eval(')
    );
  }
}
