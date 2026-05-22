import { RuntimeNode } from '../types/schema';

/**
 * Common schema node structural helpers
 */
export class NodeHelper {
  public static createDefaultNode(type: string, id?: string, props: Record<string, any> = {}, children: RuntimeNode[] = []): RuntimeNode {
    return {
      id: id || "node_" + Math.random().toString(36).substring(2, 7),
      type,
      props,
      children
    };
  }

  public static traverse(nodes: RuntimeNode[], visitor: (node: RuntimeNode) => void) {
    for (const node of nodes) {
      visitor(node);
      if (node.children && node.children.length > 0) {
        this.traverse(node.children, visitor);
      }
    }
  }
}
