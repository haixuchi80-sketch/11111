/**
 * Runtime Life Cycle Phases enum representing current operating state
 */
export enum RuntimeLifecyclePhase {
  BOOT = 'BOOT',
  LOAD_PLUGINS = 'LOAD_PLUGINS',
  INIT_STATE = 'INIT_STATE',
  INIT_MEMORY = 'INIT_MEMORY',
  START_EVENT_BUS = 'START_EVENT_BUS',
  READY = 'READY',
  RUNNING = 'RUNNING'
}

export class RuntimeLifecycleManager {
  private currentPhase: RuntimeLifecyclePhase = RuntimeLifecyclePhase.BOOT;
  private logCallback?: (phase: RuntimeLifecyclePhase) => void;

  constructor(cb?: (phase: RuntimeLifecyclePhase) => void) {
    this.logCallback = cb;
  }

  public transitionTo(nextPhase: RuntimeLifecyclePhase) {
    this.currentPhase = nextPhase;
    if (this.logCallback) {
      this.logCallback(nextPhase);
    }
  }

  public getPhase(): RuntimeLifecyclePhase {
    return this.currentPhase;
  }
}
