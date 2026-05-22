import { RuntimeState } from '../types/state';

/**
 * Operating system dynamic environmental context wrappers
 */
export interface RuntimeContext {
  sessionId: string;
  timestamp: number;
  environment: 'development' | 'production' | 'test';
  features: Record<string, boolean>;
  systemStateSummary?: string;
}

export class RuntimeContextManager {
  private activeContext: RuntimeContext;

  constructor(initialState: RuntimeState) {
    this.activeContext = {
      sessionId: initialState.session.sessionId,
      timestamp: Date.now(),
      environment: 'production',
      features: { ...initialState.session.featuresEnabled },
      systemStateSummary: 'Initializing AI Native Operating System Kernel'
    };
  }

  public getContext(): RuntimeContext {
    return { ...this.activeContext, timestamp: Date.now() };
  }

  public setFeature(key: string, enabled: boolean) {
    this.activeContext.features[key] = enabled;
  }
}
