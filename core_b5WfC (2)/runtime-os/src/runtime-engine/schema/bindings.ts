import { RuntimeNode } from '../types/schema';
import { RuntimeState } from '../types/state';

/**
 * Expression dynamic state interpolator
 */
export class BindingsEngine {
  
  public static interpolate(nodes: RuntimeNode[], state: RuntimeState): RuntimeNode[] {
    return JSON.parse(JSON.stringify(nodes)).map((node: RuntimeNode) => {
      if (node.bindings) {
        for (const [propKey, statePath] of Object.entries(node.bindings)) {
          const boundVal = this.getNestedValue(state, statePath);
          if (boundVal !== undefined) {
            node.props[propKey] = boundVal;
          }
        }
      }
      if (node.children && node.children.length > 0) {
        node.children = this.interpolate(node.children, state);
      }
      return node;
    });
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
