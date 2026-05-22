import { RuntimeNode, RuntimeState } from '../types/runtime';

/**
 * Schema Engine
 * Governing body for AST calculations, recursive tree modifications,
 * and dynamic template variable bindings
 */
export class RuntimeSchemaEngine {
  
  /**
   * Performs reactive evaluation of any data bindings inside the schema node tree
   */
  public static interpolateBindings(nodes: RuntimeNode[], state: RuntimeState): RuntimeNode[] {
    return JSON.parse(JSON.stringify(nodes)).map((node: RuntimeNode) => {
      // Direct deep clone interpolation helper
      if (node.bindings) {
        for (const [propKey, statePath] of Object.entries(node.bindings)) {
          const boundVal = this.getNestedValue(state, statePath);
          if (boundVal !== undefined) {
            node.props[propKey] = boundVal;
          }
        }
      }
      
      if (node.children && node.children.length > 0) {
        node.children = this.interpolateBindings(node.children, state);
      }
      
      return node;
    });
  }

  /**
   * Recursively inserts a candidate node at structural coordinated parent boundaries
   */
  public static insertNode(nodes: RuntimeNode[], parentId: string | undefined, nodeToInsert: RuntimeNode, position?: number): boolean {
    if (!parentId) {
      // Append directly on Root list
      const pos = position !== undefined ? position : nodes.length;
      nodes.splice(pos, 0, nodeToInsert);
      return true;
    }

    for (const node of nodes) {
      if (node.id === parentId) {
        if (!node.children) node.children = [];
        const pos = position !== undefined ? position : node.children.length;
        node.children.splice(pos, 0, nodeToInsert);
        return true;
      }
      if (node.children && node.children.length > 0) {
        const success = this.insertNode(node.children, parentId, nodeToInsert, position);
        if (success) return true;
      }
    }
    return false;
  }

  /**
   * Recursively updates properties and descriptors on coordinates matching nodeId
   */
  public static updateNode(nodes: RuntimeNode[], nodeId: string, updates: Partial<RuntimeNode>): boolean {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].id === nodeId) {
        if (updates.props) {
          nodes[i].props = { ...nodes[i].props, ...updates.props };
        }
        if (updates.type) {
          nodes[i].type = updates.type;
        }
        if (updates.bindings) {
          nodes[i].bindings = { ...nodes[i].bindings, ...updates.bindings };
        }
        if (updates.events) {
          nodes[i].events = { ...nodes[i].events, ...updates.events };
        }
        if (updates.children) {
          nodes[i].children = updates.children;
        }
        // Tailwind styling adjustments updates
        if (updates.props?.style || updates.props?.className) {
          // Normalise visual placements safely
          nodes[i].props.style = { ...nodes[i].props.style, ...updates.props?.style };
        }
        return true;
      }
      if (nodes[i].children && nodes[i].children.length > 0) {
        const success = this.updateNode(nodes[i].children, nodeId, updates);
        if (success) return true;
      }
    }
    return false;
  }

  /**
   * Recursively looks up and clips node structures from tree
   */
  public static deleteNode(nodes: RuntimeNode[], nodeId: string): boolean {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].id === nodeId) {
        nodes.splice(i, 1);
        return true;
      }
      if (nodes[i].children && nodes[i].children.length > 0) {
        const success = this.deleteNode(nodes[i].children, nodeId);
        if (success) return true;
      }
    }
    return false;
  }

  private static getNestedValue(obj: any, pathStr: string): any {
    const segments = pathStr.split('.');
    let cur = obj;
    for (const seg of segments) {
      if (cur === null || cur === undefined) return undefined;
      cur = cur[seg];
    }
    return cur;
  }
}
