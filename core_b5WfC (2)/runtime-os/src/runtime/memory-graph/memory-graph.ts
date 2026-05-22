import {
  MemoryGraph,
  MemoryEntry,
  MemoryGraph as MemoryGraphInterface
} from '../../types/runtime';

export class MemoryGraphSystem implements MemoryGraphInterface {
  private graph: MemoryGraph;

  constructor() {
    this.graph = {
      id: `memory_graph_${Date.now()}`,
      entries: [],
      preferences: {},
      evolutionHistory: [],
      bestPractices: {},
      longTermMetrics: {}
    };
  }

  public getGraph(): MemoryGraph {
    return { ...this.graph };
  }

  public addEntry(entry: Omit<MemoryEntry, 'id' | 'accessCount'>): MemoryEntry {
    const newEntry: MemoryEntry = {
      id: `memory_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      ...entry,
      accessCount: 0
    };
    this.graph.entries.push(newEntry);
    return newEntry;
  }

  public getEntry(id: string): MemoryEntry | undefined {
    const entry = this.graph.entries.find(e => e.id === id);
    if (entry) {
      entry.accessCount++;
      entry.relevanceScore = Math.min(1, entry.relevanceScore + 0.05);
    }
    return entry;
  }

  public getEntriesByType(type: MemoryEntry['type']): MemoryEntry[] {
    return this.graph.entries
      .filter(e => e.type === type)
      .sort((a, b) => b.relevanceScore - a.relevanceScore);
  }

  public getRecentEntries(limit: number = 20): MemoryEntry[] {
    return [...this.graph.entries]
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  }

  public setPreference(key: string, value: any): void {
    this.graph.preferences[key] = value;
    this.addEntry({
      type: 'user_preference',
      content: { key, value },
      timestamp: Date.now(),
      relevanceScore: 0.8
    });
  }

  public getPreference<T>(key: string): T | undefined {
    return this.graph.preferences[key];
  }

  public recordEvolution(change: string, outcome: 'positive' | 'negative' | 'neutral'): void {
    this.graph.evolutionHistory.push({
      timestamp: Date.now(),
      change,
      outcome
    });
    this.addEntry({
      type: 'brand_evolution',
      content: { change, outcome },
      timestamp: Date.now(),
      relevanceScore: outcome === 'positive' ? 0.9 : 0.7
    });
  }

  public getEvolutionHistory(): MemoryGraph['evolutionHistory'] {
    return [...this.graph.evolutionHistory];
  }

  public setBestPractice(key: string, practice: any): void {
    this.graph.bestPractices[key] = practice;
  }

  public getBestPractice<T>(key: string): T | undefined {
    return this.graph.bestPractices[key];
  }

  public trackLongTermMetric(metric: string, value: number): void {
    if (!this.graph.longTermMetrics[metric]) {
      this.graph.longTermMetrics[metric] = [];
    }
    this.graph.longTermMetrics[metric].push(value);
    if (this.graph.longTermMetrics[metric].length > 365) {
      this.graph.longTermMetrics[metric].shift();
    }
  }

  public getLongTermMetric(metric: string): number[] {
    return this.graph.longTermMetrics[metric] || [];
  }

  public recordConversionPattern(pattern: any): void {
    this.addEntry({
      type: 'conversion_pattern',
      content: pattern,
      timestamp: Date.now(),
      relevanceScore: 0.85
    });
  }

  public recordStrategyResult(strategy: string, result: any): void {
    this.addEntry({
      type: 'strategy_result',
      content: { strategy, result },
      timestamp: Date.now(),
      relevanceScore: 0.9
    });
  }

  public searchMemory(query: string): MemoryEntry[] {
    const lowerQuery = query.toLowerCase();
    return this.graph.entries
      .filter(e => {
        const contentStr = JSON.stringify(e.content).toLowerCase();
        return contentStr.includes(lowerQuery);
      })
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 10);
  }

  public forgetOldEntries(maxAgeDays: number = 30): number {
    const cutoff = Date.now() - (maxAgeDays * 24 * 60 * 60 * 1000);
    const beforeCount = this.graph.entries.length;
    this.graph.entries = this.graph.entries.filter(
      e => e.timestamp > cutoff || e.relevanceScore > 0.7
    );
    return beforeCount - this.graph.entries.length;
  }

  public getMemoryStats(): {
    totalEntries: number;
    byType: Record<string, number>;
    avgRelevance: number;
    totalPreferences: number;
  } {
    const byType: Record<string, number> = {};
    let totalRelevance = 0;

    this.graph.entries.forEach(e => {
      byType[e.type] = (byType[e.type] || 0) + 1;
      totalRelevance += e.relevanceScore;
    });

    return {
      totalEntries: this.graph.entries.length,
      byType,
      avgRelevance: this.graph.entries.length > 0 ? totalRelevance / this.graph.entries.length : 0,
      totalPreferences: Object.keys(this.graph.preferences).length
    };
  }
}
