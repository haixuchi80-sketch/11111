import { RuntimeNode, UISchema } from '../types/schema';
import { RuntimeState } from '../types/state';
import { BindingsEngine } from './bindings';

/**
 * High performance AST tree organizer
 */
export class SchemaEngine {
  
  public compute(state: RuntimeState): UISchema {
    const rawUI = state.ui;
    const interpolated = BindingsEngine.interpolate(rawUI, state);
    return { nodes: interpolated };
  }

  public static insertNode(nodes: RuntimeNode[], parentId: string | undefined, node: RuntimeNode, position?: number): boolean {
    if (!parentId) {
      const idx = position !== undefined ? position : nodes.length;
      nodes.splice(idx, 0, node);
      return true;
    }

    for (const item of nodes) {
      if (item.id === parentId) {
        if (!item.children) item.children = [];
        const idx = position !== undefined ? position : item.children.length;
        item.children.splice(idx, 0, node);
        return true;
      }
      if (item.children && item.children.length > 0) {
        const flag = this.insertNode(item.children, parentId, node, position);
        if (flag) return true;
      }
    }
    return false;
  }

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
        return true;
      }
      if (nodes[i].children && nodes[i].children.length > 0) {
        const flag = this.updateNode(nodes[i].children, nodeId, updates);
        if (flag) return true;
      }
    }
    return false;
  }

  public static deleteNode(nodes: RuntimeNode[], nodeId: string): boolean {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].id === nodeId) {
        nodes.splice(i, 1);
        return true;
      }
      if (nodes[i].children && nodes[i].children.length > 0) {
        const flag = this.deleteNode(nodes[i].children, nodeId);
        if (flag) return true;
      }
    }
    return false;
  }
}
