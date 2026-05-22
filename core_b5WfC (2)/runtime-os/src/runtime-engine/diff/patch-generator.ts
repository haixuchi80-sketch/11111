import { DiffOperation } from '../types/schema';

/**
 * Maps granular AST operations into readable descriptions
 */
export class PatchGenerator {
  
  public static generateReadablePatchLog(op: DiffOperation): string {
    switch (op.type) {
      case 'CREATE':
        return `Layout Add: Spawned modern dynamic [${op.payload?.type}] component at coordinate [${op.target}]`;
      case 'REMOVE':
        return `Layout Remove: Clipped and erased [${op.payload?.type}] element matching ID coordinate [${op.target}]`;
      case 'UPDATE':
        return `Layout Prop Update: Replaced state properties [${op.payload?.updatedKeys?.join(', ')}] on ID [${op.target}]`;
      default:
        return `Visual layout sync operational patch executed successfully. ID: ${op.target}`;
    }
  }
}
