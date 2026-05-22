import { RuntimeNode, DiffOperation } from '../types/schema';

/**
 * Advanced Incremental AST Comparator
 */
export class DiffEngine {
  
  public static diff(oldTree: RuntimeNode[], newTree: RuntimeNode[]): DiffOperation[] {
    const operations: DiffOperation[] = [];

    const oldIndex = new Map<string, RuntimeNode>();
    const newIndex = new Map<string, RuntimeNode>();

    const index = (nodes: RuntimeNode[], map: Map<string, RuntimeNode>) => {
      for (const node of nodes) {
        map.set(node.id, node);
        if (node.children && node.children.length > 0) {
          index(node.children, map);
        }
      }
    };

    index(oldTree, oldIndex);
    index(newTree, newIndex);

    // 1. Detect Removed Nodes
    for (const [id, oldNode] of oldIndex.entries()) {
      if (!newIndex.has(id)) {
        operations.push({
          type: 'REMOVE',
          target: id,
          payload: { type: oldNode.type }
        });
      }
    }

    // 2. Detect Added Nodes
    for (const [id, newNode] of newIndex.entries()) {
      if (!oldIndex.has(id)) {
        operations.push({
          type: 'CREATE',
          target: id,
          payload: { type: newNode.type, props: newNode.props }
        });
      }
    }

    // 3. Detect Proportions Updates
    for (const [id, newNode] of newIndex.entries()) {
      const oldNode = oldIndex.get(id);
      if (oldNode) {
        let dirty = false;
        const changedProps: Record<string, any> = {};

        const allKeys = new Set([...Object.keys(oldNode.props || {}), ...Object.keys(newNode.props || {})]);
        for (const k of allKeys) {
          if (JSON.stringify(oldNode.props?.[k]) !== JSON.stringify(newNode.props?.[k])) {
            dirty = true;
            changedProps[k] = newNode.props?.[k];
          }
        }

        if (dirty) {
          operations.push({
            type: 'UPDATE',
            target: id,
            payload: {
              updatedKeys: Object.keys(changedProps),
              propsSummary: changedProps
            }
          });
        }
      }
    }

    return operations;
  }
}
