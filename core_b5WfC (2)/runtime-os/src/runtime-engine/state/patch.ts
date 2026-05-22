import { RuntimeState, StatePatch } from '../types/state';

/**
 * Operations patches processor
 */
export class StatePatchEngine {
  
  public static apply(state: RuntimeState, patch: StatePatch): RuntimeState {
    const cloned = JSON.parse(JSON.stringify(state));
    const segments = patch.path.split('.');
    
    let current = cloned;
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (i === segments.length - 1) {
        switch (patch.op) {
          case 'set':
            current[seg] = patch.value;
            break;
            
          case 'remove':
            if (Array.isArray(current)) {
              const idx = parseInt(seg, 10);
              if (!isNaN(idx)) {
                current.splice(idx, 1);
              }
            } else {
              delete current[seg];
            }
            break;
            
          case 'append':
            if (!Array.isArray(current[seg])) {
              current[seg] = [];
            }
            current[seg].push(patch.value);
            break;
        }
      } else {
        if (!current[seg]) {
          current[seg] = {};
        }
        current = current[seg];
      }
    }
    
    return cloned;
  }
}
