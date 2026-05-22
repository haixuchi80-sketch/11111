import { RuntimeNode, DiffOperation } from '../types/runtime';

/**
 * Advanced Incremental AST Diff Engine
 * Identifies targeted element operations comparing historic vs candidate trees
 */
export class RuntimeDiffEngine {
  
  public static compute(oldNodes: RuntimeNode[], newNodes: RuntimeNode[]): DiffOperation[] {
    const diffs: DiffOperation[] = [];

    // Map indexing for quick layout comparison
    const oldIndex = new Map<string, RuntimeNode>();
    const newIndex = new Map<string, RuntimeNode>();

    const traverseAndIndex = (nodes: RuntimeNode[], map: Map<string, RuntimeNode>) => {
      for (const node of nodes) {
        map.set(node.id, node);
        if (node.children && node.children.length > 0) {
          traverseAndIndex(node.children, map);
        }
      }
    };

    traverseAndIndex(oldNodes, oldIndex);
    traverseAndIndex(newNodes, newIndex);

    // 1. Detect Removed AST Nodes
    for (const [id, oldNode] of oldIndex.entries()) {
      if (!newIndex.has(id)) {
        diffs.push({
          type: 'REMOVE_NODE',
          target: id,
          payload: { type: oldNode.type }
        });
      }
    }

    // 2. Detect Added AST Nodes
    for (const [id, newNode] of newIndex.entries()) {
      if (!oldIndex.has(id)) {
        diffs.push({
          type: 'CREATE_NODE',
          target: id,
          payload: {
            type: newNode.type,
            props: newNode.props,
            style: newNode.style
          }
        });
      }
    }

    // 3. Detect Updates to Commonalities
    for (const [id, newNode] of newIndex.entries()) {
      const oldNode = oldIndex.get(id);
      if (oldNode) {
        // Did properties adjust?
        const changedProps: Record<string, any> = {};
        let modified = false;

        const allKeys = new Set([...Object.keys(oldNode.props || {}), ...Object.keys(newNode.props || {})]);
        for (const k of allKeys) {
          if (JSON.stringify(oldNode.props?.[k]) !== JSON.stringify(newNode.props?.[k])) {
            changedProps[k] = newNode.props?.[k];
            modified = true;
          }
        }

        // Did styles adjust?
        if (JSON.stringify(oldNode.props?.style || {}) !== JSON.stringify(newNode.props?.style || {})) {
          modified = true;
        }

        if (modified) {
          diffs.push({
            type: 'UPDATE_PROP',
            target: id,
            payload: {
              updatedKeys: Object.keys(changedProps),
              propsSummary: changedProps
            }
          });
        }

        // Did structural positioning or indexing order flip?
        const oldChildrenIds = (oldNode.children || []).map(c => c.id).join(',');
        const newChildrenIds = (newNode.children || []).map(c => c.id).join(',');
        if (oldChildrenIds !== newChildrenIds && newChildrenIds.length > 0) {
          diffs.push({
            type: 'MOVE_NODE',
            target: id,
            payload: {
              oldOrder: oldChildrenIds.split(','),
              newOrder: newChildrenIds.split(',')
            }
          });
        }
      }
    }

    return diffs;
  }
}
