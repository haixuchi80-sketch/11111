import { MetaReasoningInsight } from '../types/origin';

/**
 * Meta Reasoning Core checking self logic and upgrading thinking loops recursively
 */
export class MetaReasoningCore {
  private reasoningLog: MetaReasoningInsight[] = [];

  /**
   * Evaluates logic logs to adjust future prompt context parameters
   */
  public recursivelyEvaluateThinking(recentActionTypes: string[], recentSystemLogs: string[]): MetaReasoningInsight {
    const totalCount = recentActionTypes.length;
    let evaluationResult: 'logical' | 'divergent' | 'optimized' = 'logical';
    let justification = "Logical continuity validated. Action pipeline remains tightly aligned.";
    const reformattedDirectives: string[] = [];

    // Check for repetitive actions loop (divergence check)
    if (totalCount >= 3) {
      const uniqueTypes = new Set(recentActionTypes);
      if (uniqueTypes.size === 1) {
        evaluationResult = 'divergent';
        justification = "Cognitive Trap Detected: System has dispatched identical Action type in a tight loop. Injecting behavioral diversity offsets.";
        reformattedDirectives.push("Dampen repetitive Action dispatches by inserting high-diversity conversion metric nodes.");
      }
    }

    // Check for errors volume in logs
    const errorLogs = recentSystemLogs.filter(log => log.toLowerCase().includes('error') || log.toLowerCase().includes('warning'));
    if (errorLogs.length > 2) {
      evaluationResult = 'divergent';
      justification = "System friction observed: Multiple warning telemetry lines detected. Re-evaluating validation margins.";
      reformattedDirectives.push("Execute strict preventative validations prior to dispatch and trigger sandbox simulations.");
    }

    if (evaluationResult === 'logical' && totalCount > 0) {
      evaluationResult = 'optimized';
      justification = "Systems ticking smoothly: Aligning objectives metrics with high-efficiency output directives.";
      reformattedDirectives.push("Accelerate interactive user feedback with speculative simulation forecasts.");
    }

    const insight: MetaReasoningInsight = {
      id: "insight_" + Math.random().toString(36).substring(2, 6) + "_" + Date.now().toString().substring(11),
      timestamp: Date.now(),
      observedLogicSequence: recentActionTypes.join(' -> ') || "idle_system_wait",
      evaluationResult,
      reformattedDirectives,
      cognitiveRefactorJustification: justification
    };

    this.reasoningLog.unshift(insight);
    if (this.reasoningLog.length > 50) {
      this.reasoningLog.pop();
    }

    return insight;
  }

  public getInsightsHistory(): MetaReasoningInsight[] {
    return this.reasoningLog;
  }
}
