/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  RotateCcw, 
  Terminal, 
  Code, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  RefreshCw, 
  Info,
  Undo,
  Redo,
  AlertCircle,
  Clock,
  Send,
  Sliders,
  Database,
  Search,
  Plus,
  Trash2,
  BookmarkCheck,
  Globe,
  Brain,
  Cpu,
  Infinity,
  Flame
} from 'lucide-react';
import { RuntimeEngine } from './runtime/runtime-dispatcher';
import { SchemaRenderer } from './components/SchemaRenderer';
import { ArchitectureModel } from './components/ArchitectureModel';
import { COMMERCE_AI_PRESETS, PresetOption } from './utils/presets';
import { ActionProtocol, SchemaNode, DiffPatch, ValidationError } from './types/runtime';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab ] = useState<'blueprint' | 'ast' | 'middleware' | 'origin'>('origin');
  
  // Pipeline simulation stages
  const [currentStage, setCurrentStage] = useState<'idle' | 'ai_generation' | 'action_protocol' | 'middleware_validation' | 'diff_computation' | 'committed'>('idle');
  
  // Selection nodes for live editor parameters view
  const [selectedNodeId, setSelectedNodeId] = useState<string | undefined>(undefined);
  
  // Simple trigger to force-update React when runtime state changes
  const [renderCount, setRenderCount] = useState(0);

  // Buffer state to display transient AI Reasoning or logs before committing
  const [aiAnalysis, setAiAnalysis] = useState<string>('System initialized. Operating at maximum integrity.');
  const [aiActionsQueue, setAiActionsQueue] = useState<Partial<ActionProtocol>[]>([]);
  const [latestDiffs, setLatestDiffs] = useState<DiffPatch[]>([]);
  const [validationWarnings, setValidationWarnings] = useState<ValidationError[]>([]);

  // Keep a stable ref of our state engine so it survives re-renders and handles undos/redos accurately
  const engineRef = useRef<RuntimeEngine>(null!);
  if (!engineRef.current) {
    engineRef.current = new RuntimeEngine();
  }

  const engine = engineRef.current;
  const state = engine.getSnapshotState();
  const logs = engine.getLogs();
  const history = engine.getHistory();
  const historyIndex = engine.getHistoryIndex();

  const underlying = engine.getUnderlyingCore();
  const consciousKernel = underlying.getConsciousKernel();
  const autonomousLoop = underlying.getAutonomousLoop();
  const civilizationNetwork = underlying.getCivilizationNetwork();
  
  const loopHistory = autonomousLoop.getLoopHistory();
  const latestLoopReport = loopHistory[0];
  const memoryField = autonomousLoop.getMemoryField().getField();
  const civilizationNodes = civilizationNetwork.getNetworkNodes();
  const civilizationKernel = underlying.getCivilizationKernel();
  const civilizationSubstrate = civilizationKernel.getSubstrate();
  const absoluteKernel = underlying.getAbsoluteConsciousnessKernel();
  const absoluteSubstrate = absoluteKernel.getSubstrate();
  const existenceKernel = underlying.getExistenceFabricKernel();
  const existenceSubstrate = existenceKernel.getSubstrate();
  const infiniteKernel = underlying.getInfiniteConsciousnessKernel();
  const infiniteSubstrate = infiniteKernel.getSubstrate();
  const genesisKernel = underlying.getRealityGenesisKernel();
  const genesisSubstrate = genesisKernel.getSubstrate();
  const autoIntelKernel = underlying.getAutonomousIntelligenceKernel();
  const autoIntelSubstrate = autoIntelKernel.getSubstrate();
  const infAutoKernel = underlying.getInfiniteAutonomousKernel();
  const infAutoSubstrate = infAutoKernel.getSubstrate();
  const metaExistenceKernel = underlying.getMetaExistenceKernel();
  const metaExistenceSubstrate = metaExistenceKernel.getSubstrate();
  const universalOriginKernel = underlying.getUniversalOriginKernel();
  const universalOriginSubstrate = universalOriginKernel.getSubstrate();
  const absoluteSingularityKernel = underlying.getAbsoluteSingularityKernel();
  const absoluteSingularitySubstrate = absoluteSingularityKernel.getSubstrate();

  // Highlight stage sequencing timing helper
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  /**
   * Action dispatcher pipeline
   */
  const handleDispatchAction = (act: Partial<ActionProtocol>) => {
    setSelectedNodeId(act.payload?.nodeId);
    
    // Dispatch
    const output = engine.dispatch(act);
    setLatestDiffs(output.patches);
    setValidationWarnings(output.errors);
    
    // Force reactive re-render
    setRenderCount(prev => prev + 1);
    return output;
  };

  /**
   * AI Action Generation endpoint controller connecting to server-side Gemini API
   */
  const handleRunAIEngine = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setAiActionsQueue([]);
    setLatestDiffs([]);
    setValidationWarnings([]);
    
    // 1. Stage: AI Generation Model triggered
    setCurrentStage('ai_generation');
    setAiAnalysis('Contacting secure server-side Gemini gateway. Parsing ambient Commerce goal alignments...');
    await delay(650);

    try {
      const response = await fetch('/api/gemini/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt,
          currentSchema: state.ui,
          memoryContext: state.memory
        })
      });

      if (!response.ok) {
        const errDetails = await response.json();
        throw new Error(errDetails.error || errDetails.details || 'Connection dropped.');
      }

      const result = await response.json();
      
      // Load generated protocols into queue
      setAiAnalysis(result.reasoning || 'Actions alignment calculated.');
      if (result.memoryObjective) {
        // Adapt state memory objective
        handleDispatchAction({
          type: 'SET_STATE',
          payload: { statePath: 'memory.objective', value: result.memoryObjective },
          reasoning: "Incrementally adjusting business target objective from AI analysis."
        });
      }

      const generatedActions: Partial<ActionProtocol>[] = result.actions || [];
      setAiActionsQueue(generatedActions);
      
      // 2. Stage: Action Protocol received
      setCurrentStage('action_protocol');
      await delay(800);

      // Execute action protocols sequentially (Trace timeline simulation)
      for (let i = 0; i < generatedActions.length; i++) {
        const action = generatedActions[i];
        
        // 3. Stage: Validate incoming action
        setCurrentStage('middleware_validation');
        await delay(500);

        // 4. Stage: Diff computation and commit
        setCurrentStage('diff_computation');
        
        const dispatchResult = handleDispatchAction(action);
        await delay(600);

        if (!dispatchResult.success) {
          setAiAnalysis(`Workflow interrupted: ${dispatchResult.errors[0]?.message || 'Blocked'}`);
          break;
        }
      }

      // 5. Done Committing
      setCurrentStage('committed');
      setPrompt('');
      
    } catch (err: any) {
      console.error(err);
      setAiAnalysis(`Pipeline execution halted: ${err.message || 'Intermittent API failure'}`);
      
      // Log blocked transactions into telemetry error state
      handleDispatchAction({
        type: 'SET_STATE',
        payload: { statePath: 'session.errorCount', value: state.session.errorCount + 1 }
      });
      setCurrentStage('idle');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Triggers a preset scenario prompt directly
   */
  const handleSelectPreset = (preset: PresetOption) => {
    setPrompt(preset.prompt);
  };

  /**
   * Explicit element insertion (Manual testing to trace deterministic layout)
   */
  const handleQuickAddNode = (type: SchemaNode['type']) => {
    const randomId = `${type}_${Math.random().toString(36).substr(2, 5)}`;
    
    let defaultProps:any = {};
    if (type === 'metric') {
      defaultProps = { metricLabel: 'Quick Metric tag', metricValue: '78%', metricTrend: 'up' };
    } else if (type === 'card') {
      defaultProps = { title: 'Manually Dispatched Card Element', subtitle: 'Bypassed AI inference model successfully' };
    } else if (type === 'button') {
      defaultProps = { label: 'Clickable Event', variant: 'success' };
    } else {
      defaultProps = { label: 'Sample typography node structure' };
    }

    handleDispatchAction({
      type: 'CREATE_NODE',
      payload: {
        node: {
          id: randomId,
          type: type,
          props: defaultProps,
          style: { className: type === 'card' ? 'border border-zinc-200 p-4 bg-white rounded-lg shadow-sm' : 'p-2' }
        }
      },
      reasoning: "User manual layout testing transaction."
    });
  };

  /**
   * Clears sandbox back to preset
   */
  const handleResetDesktop = () => {
    engine.dispatch({ type: 'RESET_DESKTOP' });
    setLatestDiffs([]);
    setValidationWarnings([]);
    setAiActionsQueue([]);
    setAiAnalysis('Desktop environment state successfully restored to initial artisan preset.');
    setCurrentStage('idle');
    setSelectedNodeId(undefined);
    setRenderCount(prev => prev + 1);
  };

  /**
   * Visual feedback when items inside sandbox are clicked
   */
  const handleSandboxActionTriggered = (nodeId: string, label: string) => {
    // Record visual telemetry clicks count
    setAiAnalysis(`Sandbox event broadcast. Element [${nodeId}] label "${label}" triggered dispatch.`);
    
    // Simulate interactive transaction state loop
    handleDispatchAction({
      type: 'UPDATE_NODE',
      payload: {
        nodeId: nodeId,
        updates: {
          props: { label: `Click Recorded! (${new Date().toLocaleTimeString()})` }
        }
      },
      reasoning: "Sync sandbox interaction click log into AST properties."
    });
  };

  // Safe node inspector lookup details
  const lookupSelectedNode = (): SchemaNode | null => {
    if (!selectedNodeId) return null;
    const findNode = (nodes: SchemaNode[]): SchemaNode | null => {
      for (const n of nodes) {
        if (n.id === selectedNodeId) return n;
        if (n.children && n.children.length > 0) {
          const res = findNode(n.children);
          if (res) return res;
        }
      }
      return null;
    };
    return findNode(state.ui);
  };

  const selectedNodeObj = lookupSelectedNode();

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans select-none antialiased text-zinc-800">
      
      {/* Dynamic Upper Operational Grid Bar containing title and telemetry pings */}
      <header className="bg-white border-b border-zinc-200/80 sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-white shadow-md shadow-amber-500/20">
              <Sparkles className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-amber-600 bg-amber-50 border border-amber-200/60 px-1.5 py-0.5 rounded">
                  v1.2 Core
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">UTC: 2026-05-22</span>
              </div>
              <h1 className="text-xl font-serif font-black tracking-tight text-zinc-900 leading-none">
                AI Native Runtime Engine
              </h1>
            </div>
          </div>

          {/* Telemetry quick status chips */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="bg-zinc-50 border border-zinc-150 px-3 py-1.5 rounded-lg flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5 text-zinc-400" />
              <div className="flex flex-col">
                <span className="text-[9px] text-zinc-400 font-mono leading-none">ERRORS RECORDED</span>
                <span className="text-xs font-mono font-bold text-zinc-700">{state.session.errorCount}</span>
              </div>
            </div>
            <div className="bg-zinc-50 border border-zinc-150 px-3 py-1.5 rounded-lg flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              <div className="flex flex-col">
                <span className="text-[9px] text-zinc-400 font-mono leading-none">TIMELINE POINTER</span>
                <span className="text-xs font-mono font-bold text-zinc-700">Snap #{historyIndex} / {history.length - 1}</span>
              </div>
            </div>
            <button 
              onClick={handleResetDesktop}
              className="px-3.5 py-2 text-xs font-medium bg-zinc-100 hover:bg-zinc-200 active:scale-95 text-zinc-700 rounded-lg flex items-center gap-2 transition-all cursor-pointer border border-zinc-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset State
            </button>
          </div>
        </div>
      </header>

      {/* Main interactive grid content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Controls, Logs, Schema inspectors (8 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">

          {/* Graphical Pipeline Indicator */}
          <ArchitectureModel 
            currentStage={currentStage}
            middlewareStatus={logs[0]?.status || 'idle'}
            telemetry={{
              actionsCounter: state.session.actionsCounter,
              errorCount: state.session.errorCount,
              featuresEnabled: state.session.featuresEnabled
            }}
          />

          {/* Action Gateway & Quick Presets Picker */}
          <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h2 className="text-base font-serif font-semibold text-zinc-900">
                AI Native Prompt Interface
              </h2>
            </div>
            
            <p className="text-xs text-zinc-500 mb-4 font-sans leading-relaxed">
              AI does not write HTML. Instead, it computes and returns Action lists that modify our core state AST deterministically. Explain what commerce layouts you wish to establish below.
            </p>

            <form onSubmit={handleRunAIEngine} className="relative flex items-center gap-2">
              <input 
                type="text"
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                disabled={isLoading}
                placeholder="e.g. Add a list element for sourdough cake variants, style theme to warm amber..."
                className="w-full text-sm placeholder-zinc-400 text-zinc-800 bg-zinc-50 hover:bg-zinc-100/60 focus:bg-white border border-zinc-200 focus:border-amber-500 focus:outline-none px-4 py-3.5 pr-24 rounded-xl transition-all font-sans"
              />
              
              <div className="absolute right-2 flex items-center gap-1">
                {isLoading ? (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 text-white text-xs font-semibold rounded-lg">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    <span>Thinking...</span>
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={!prompt.trim()}
                    className="p-2.5 bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-100 disabled:text-zinc-400 text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>

            {/* Presets Grid */}
            <div className="mt-4">
              <div className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase mb-2">
                SCENARIO PROMPT SAMPLES
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {COMMERCE_AI_PRESETS.map((p) => {
                  const borderCol = p.category === 'malicious' ? 'hover:border-red-300' : p.category === 'styling' ? 'hover:border-amber-300' : 'hover:border-zinc-350';
                  const indicatorCol = p.category === 'malicious' ? 'bg-red-400' : p.category === 'styling' ? 'bg-amber-400' : 'bg-emerald-400';
                  
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSelectPreset(p)}
                      disabled={isLoading}
                      className={`text-left text-xs p-2.5 bg-zinc-50/75 hover:bg-zinc-100 border border-zinc-200/70 rounded-xl transition-all cursor-pointer flex items-center gap-2 font-medium text-zinc-700 ${borderCol}`}
                    >
                      <span className="text-sm">{p.icon}</span>
                      <div className="flex-1 min-w-0 pr-1">
                        <p className="truncate leading-none">{p.label}</p>
                        <p className="text-[9px] text-zinc-400 truncate mt-0.5">{p.prompt}</p>
                      </div>
                      <span className={`w-1.5 h-1.5 rounded-full ${indicatorCol}`}></span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* AI Reasoning and Action Queue Trace Terminal */}
          {(aiActionsQueue.length > 0 || aiAnalysis) && (
            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 text-zinc-200 shadow-xl font-mono">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4.5 h-4.5 text-amber-500 animate-pulse" />
                  <span className="text-xs font-semibold tracking-wider text-zinc-300">
                    AI GATEWAY LOGS & DESCRIPTIONS
                  </span>
                </div>
                <span className="text-[10px] text-zinc-500">SESSION MODE</span>
              </div>

              {/* Reasoning Block */}
              <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-lg text-xs leading-relaxed text-zinc-300 mb-4 font-sans">
                <p className="text-[10px] font-mono font-semibold tracking-widest text-amber-500 uppercase mb-1 flex items-center gap-1.5">
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  AI Rationale Deduction:
                </p>
                {aiAnalysis}
              </div>

              {/* Action queue steps rendering */}
              {aiActionsQueue.length > 0 && (
                <div>
                  <div className="text-[10px] text-zinc-500 mb-2 font-mono">ACTION PROTOCOLS QUEUE:</div>
                  <div className="space-y-2">
                    {aiActionsQueue.map((act, index) => (
                      <div key={index} className="flex items-center justify-between p-2.5 bg-zinc-900 rounded-lg border border-zinc-800 text-[11px]">
                        <div className="flex items-center gap-2">
                          <span className="text-zinc-500">#{index+1}</span>
                          <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-indigo-400 font-bold tracking-wider font-mono">
                            {act.type}
                          </span>
                          <span className="text-zinc-300">
                            node: <span className="text-zinc-400">{act.payload?.nodeId || act.payload?.node?.id || 'root'}</span>
                          </span>
                        </div>
                        <span className="text-xs text-zinc-500 italic truncate max-w-[200px]">{act.reasoning || 'No details.'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Sub-Inspectors tabs (Schema, Logs, Diffs) */}
          <div className="bg-white border border-zinc-200/80 rounded-2xl shadow-sm flex flex-col">
            <div className="flex border-b border-zinc-200/80 px-4 overflow-x-auto select-none">
              <button 
                onClick={() => setActiveTab('origin')}
                className={`py-3.5 px-4 text-xs font-semibold font-mono tracking-wider border-b-2 hover:text-zinc-900 flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'origin' ? 'border-amber-500 text-zinc-900' : 'border-transparent text-zinc-400'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Origin Conscious Loop
              </button>
              <button 
                onClick={() => setActiveTab('blueprint')}
                className={`py-3.5 px-4 text-xs font-semibold font-mono tracking-wider border-b-2 hover:text-zinc-900 flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'blueprint' ? 'border-amber-500 text-zinc-900' : 'border-transparent text-zinc-400'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                AST Schema Explorer
              </button>
              <button 
                onClick={() => setActiveTab('middleware')}
                className={`py-3.5 px-4 text-xs font-semibold font-mono tracking-wider border-b-2 hover:text-zinc-900 flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'middleware' ? 'border-amber-500 text-zinc-900' : 'border-transparent text-zinc-400'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Validation Terminals ({logs.length})
              </button>
            </div>

            {/* Origin Conscious Loop Tab Panel */}
            {activeTab === 'origin' && (
              <div className="p-5 flex flex-col gap-6">
                
                {/* 1. AUTONOMOUS LOOP STEP STATUS */}
                <div className="border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>AUTONOMOUS FEEDBACK HEARTBEAT LOOP</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-mono text-[9px] font-bold uppercase animate-pulse">
                      LOOP TICK #{latestLoopReport?.loopIndex || 0}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-500 leading-normal">
                    This runtime is autonomous: on every dispatch or temporal change, it ticks through the loop to maintain digital reality coherence.
                  </p>

                  {/* Visual Loop Chain */}
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-1 pt-1">
                    {[
                      { step: "Perceive", label: "01", active: true },
                      { step: "Understand", label: "02", active: true },
                      { step: "Model", label: "03", active: true },
                      { step: "Reason", label: "04", active: true },
                      { step: "Predict", label: "05", active: true },
                      { step: "Mutate", label: "06", active: true },
                      { step: "Optimize", label: "07", active: true },
                      { step: "Expand", label: "08", active: true },
                    ].map((stepObj) => (
                      <div 
                        key={stepObj.step} 
                        className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all ${
                          stepObj.active 
                            ? 'bg-amber-50 border-amber-200 text-amber-900 shadow-sm shadow-amber-500/5 font-bold' 
                            : 'bg-zinc-50 border-zinc-200 text-zinc-400'
                        }`}
                      >
                        <span className="font-mono text-[9px] leading-tight block opacity-60">{stepObj.label}</span>
                        <span className="text-[10px] leading-snug truncate w-full mt-0.5">{stepObj.step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. REALITY ENGINE SPACE UNIVERSE */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                    <Layers className="w-3.5 h-3.5 text-zinc-500" />
                    <span>REALITY STATE UNIVERSE (ORIGIN AST COMPRESSED)</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3 border border-zinc-150 rounded-xl bg-white flex flex-col gap-1 select-none">
                      <span className="text-[9px] font-mono text-zinc-400 uppercase">State Space Size</span>
                      <span className="text-sm font-mono font-bold text-zinc-700">{state.ui.length} UI AST Nodes</span>
                      <p className="text-[10px] text-zinc-400 font-sans mt-0.5">Running layout stream representation</p>
                    </div>
                    <div className="p-3 border border-zinc-150 rounded-xl bg-white flex flex-col gap-1 select-none">
                      <span className="text-[9px] font-mono text-zinc-400 uppercase">Self Adaptation Fitness</span>
                      <span className="text-sm font-mono font-bold text-emerald-600">{latestLoopReport?.currentFitness || 100}/100</span>
                      <p className="text-[10px] text-zinc-400 font-sans mt-0.5">Calculated state alignment fitness score</p>
                    </div>
                    <div className="p-3 border border-zinc-150 rounded-xl bg-white flex flex-col gap-1 select-none">
                      <span className="text-[9px] font-mono text-zinc-400 uppercase">Temporal Entropy</span>
                      <span className="text-sm font-mono font-bold text-zinc-500">{(latestLoopReport?.currentReality?.temporalSpace?.predictedStateEntropy || 0.12).toFixed(2)}</span>
                      <p className="text-[10px] text-zinc-400 font-sans mt-0.5">Predicted operational deviation rate</p>
                    </div>
                  </div>
                </div>

                {/* 3. UNIVERSAL MEMORY FIELD */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Database className="w-3.5 h-3.5 text-zinc-500" />
                      <span>UNIVERSAL INTEL MEMORY FIELD</span>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-400">PERSISTENT KNOWLEDGE</span>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 text-zinc-300 font-mono text-[10.5px] max-h-40 overflow-y-auto space-y-2">
                    {/* Compress Semantic Summary */}
                    {memoryField?.compressedObservations && memoryField.compressedObservations.length > 0 ? (
                      <div className="p-2 bg-amber-950/20 border border-amber-900/45 rounded-lg text-amber-400">
                        <span className="font-bold border-b border-amber-900/35 pb-1 block mb-1">壓縮語義總結 (Compressed Semantic Observations):</span>
                        {memoryField.compressedObservations[0]}
                      </div>
                    ) : (
                      <div className="p-2 bg-amber-950/20 border border-amber-900/45 rounded-lg text-amber-400">
                        Initializing semantic vector synthesis summaries...
                      </div>
                    )}

                    {/* Timeline Log stream */}
                    <div>
                      <span className="font-bold text-zinc-500 block mb-1">EVOLUTION LOGS TIMELINE:</span>
                      {memoryField?.evolutionTimelineLogs && memoryField.evolutionTimelineLogs.length > 0 ? (
                        <div className="space-y-1">
                          {memoryField.evolutionTimelineLogs.slice(0, 4).map((line: string, i: number) => (
                            <div key={i} className="text-zinc-400 truncate">» {line}</div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-zinc-500 italic">No timeline entries recorded yet.</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 4. META REASONING LOGS */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                    <Sliders className="w-3.5 h-3.5 text-zinc-500" />
                    <span>RECURSIVE META-COGNITION LAYER</span>
                  </div>

                  <div className="p-3.5 border border-zinc-150 rounded-xl bg-zinc-50/50 flex flex-col gap-2">
                    <div className="text-[11px] select-all leading-relaxed bg-white border border-zinc-200 rounded-lg p-2.5 font-mono">
                      <span className="text-amber-600 font-bold block mb-1">[Thinking Evaluator Root]</span>
                      {latestLoopReport?.metaInsight?.cognitiveRefactorJustification || "Analysing recent dispatch trajectory logic structures. No anomalies identified."}
                    </div>

                    {latestLoopReport?.metaInsight?.reformattedDirectives && latestLoopReport.metaInsight.reformattedDirectives.length > 0 && (
                      <div className="flex flex-col gap-1.5 pt-1">
                        <span className="text-[9.5px] text-zinc-400 font-mono uppercase font-bold tracking-wider">Dynamic Directives Produced:</span>
                        {latestLoopReport.metaInsight.reformattedDirectives.map((cmd: string, idx: number) => (
                          <div key={idx} className="text-xs text-zinc-650 bg-amber-50 text-amber-900 border border-amber-200/50 p-2 rounded-lg font-mono">
                            ⚡ {cmd}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 5. TRANSCENDENCE & REALITY SYNTHESIS (LAYER 5 ADDITION) */}
                <div className="flex flex-col gap-3 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
                      <span>UNIVERSAL COGNITIVE REALITY SYNTHESIS</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[9px] font-bold uppercase select-none">
                      TRANSCENDENCE SCORE: {underlying.getRealitySynthesisEngine().getTranscendentModel(state, latestLoopReport?.loopIndex || 0).transcendenceScore}/100
                    </span>
                  </div>

                  {/* Active Law Engine generated dynamic rules */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-mono font-bold tracking-wide text-zinc-400 uppercase">DYNAMIC LAWS COMPILED (LAW ENGINE)</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {underlying.getRealitySynthesisEngine().getTranscendentModel(state, latestLoopReport?.loopIndex || 0).activeLaws.map((lawObj: any) => (
                        <div key={lawObj.id} className="p-2.5 border border-zinc-200/60 bg-white rounded-xl flex flex-col gap-1 select-none">
                          <span className="text-xs font-mono font-bold text-zinc-700">📜 {lawObj.lawName}</span>
                          <span className="text-[10px] text-zinc-400 font-mono">Condition: {lawObj.condition}</span>
                          <span className="text-[9px] text-zinc-500 font-mono">Multiplier: x{lawObj.effectMultiplier}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ontological primitives */}
                  <div className="flex flex-col gap-2 pt-2 border-t border-zinc-200/50">
                    <span className="text-[10px] font-mono font-bold tracking-wide text-zinc-400 uppercase">ONTOLOGICAL PRIMITIVES & EXISTENCE PRIMITIVES</span>
                    <div className="space-y-1.5">
                      {underlying.getRealitySynthesisEngine().getTranscendentModel(state, latestLoopReport?.loopIndex || 0).ontologicalPrimitives.map((prim: any) => (
                        <div key={prim.id} className="text-xs font-mono text-zinc-650 flex flex-col gap-0.5 bg-white border border-zinc-150 p-2 rounded-lg">
                          <div className="flex items-center justify-between font-bold">
                            <span className="text-zinc-700">✦ Category: {prim.category}</span>
                            <span className="text-[10px] text-amber-600">ID: {prim.id}</span>
                          </div>
                          <span className="text-[11px] text-zinc-500">{prim.description}</span>
                          <span className="text-[10px] text-zinc-400 italic">Instance Status: "{prim.currentValue}"</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dimensional Memories */}
                  <div className="flex flex-col gap-2 pt-2 border-t border-zinc-200/50">
                    <span className="text-[10px] font-mono font-bold tracking-wide text-zinc-400 uppercase">DIMENSIONAL MEMORY INDEX SNAPSHOTS</span>
                    <div className="max-h-32 overflow-y-auto space-y-1 bg-zinc-900 text-zinc-400 p-2 rounded-lg font-mono text-[9px] border border-zinc-800">
                      {underlying.getRealitySynthesisEngine().getTranscendentModel(state, latestLoopReport?.loopIndex || 0).dimensionalMemories.map((cell: any) => (
                        <div key={cell.coordinateId} className="flex flex-col border-b border-zinc-800 pb-1 mb-1">
                          <span className="text-amber-500 font-bold">[Dimension: {cell.dimensionName}] Coordinate: {cell.coordinateId}</span>
                          <span className="text-zinc-300">» {cell.logSummary}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 7. AUTONOMOUS CIVILIZATION SUBSTRATE (LAYER 5 MULTI-AGENT PROJECTION) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Globe className="w-3.5 h-3.5 text-zinc-500" />
                      <span>AUTONOMOUS CIVILIZATION SUBSTRATE</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-mono text-[9px] font-bold uppercase select-none">
                      UNIFIED INTELLIGENCE FIELD
                    </span>
                  </div>

                  {/* Endless Loop Heartbeat Status */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">CIVILIZATION LOOP</span>
                      <span className="text-xs font-mono font-bold text-indigo-700 uppercase animate-pulse">⚡ {civilizationSubstrate.civilizationLoop.currentPhaseName}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">STEP INDEX</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">TICK #{civilizationSubstrate.civilizationLoop.loopStepIndex}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">ACCUMULATED ENERGY</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{civilizationSubstrate.civilizationLoop.totalAccumulatedEnergy} ERG</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">CONSENSUS STABILITY</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">{civilizationSubstrate.consensus.consensusStabilityScore}%</span>
                    </div>
                  </div>

                  {/* Shared Cognition/Directives */}
                  <div className="bg-white border border-zinc-200/60 p-3 rounded-xl flex flex-col gap-2">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-400 uppercase">SHARED COGNITION DIRECTIVES MATRIX</span>
                    <div className="space-y-1">
                      {civilizationSubstrate.collectiveIntelligence.sharedEvolutionDirectives.map((dir, idx) => (
                        <div key={idx} className="text-xs font-mono text-zinc-650 bg-zinc-50 p-2 rounded border border-zinc-150/50">
                          ⚙️ {dir}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Governance & Governor Settings */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none">
                      <span className="text-[10px] font-mono font-bold tracking-wide text-zinc-400 uppercase">CIVILIZATION GOVERNANCE</span>
                      <div className="space-y-1 font-mono text-xs">
                        <div className="flex justify-between items-center text-zinc-600">
                          <span>Collapse Prevention Limit:</span>
                          <span className="font-bold text-zinc-850">ACTIVED</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-600">
                          <span>Recursion Limit Ceiling:</span>
                          <span className="font-bold text-zinc-850">{civilizationSubstrate.governance.recursionDepthGovernorLimit} depths</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-600">
                          <span>Goal Pollution Check:</span>
                          <span className={civilizationSubstrate.governance.isGoalPolluted ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>
                            {civilizationSubstrate.governance.isGoalPolluted ? 'POLLUTED' : 'SECURE'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none">
                      <span className="text-[10px] font-mono font-bold tracking-wide text-zinc-400 uppercase">EVOLUTION GOVERNOR</span>
                      <div className="space-y-1 font-mono text-xs">
                        <div className="flex justify-between items-center text-zinc-600">
                          <span>Mutation Speed scale:</span>
                          <span className="font-bold text-zinc-850">{civilizationSubstrate.evolutionGovernor.mutationSpeedScale.toFixed(2)}x</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-600">
                          <span>Mutation Rigidity Score:</span>
                          <span className="font-bold text-zinc-850">{(civilizationSubstrate.evolutionGovernor.mutationRigidnessIndex).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-600">
                          <span>Overload Dampener active:</span>
                          <span className={civilizationSubstrate.evolutionGovernor.dampeningActive ? 'text-amber-600 font-bold' : 'text-zinc-500 font-bold'}>
                            {civilizationSubstrate.evolutionGovernor.dampeningActive ? 'ACTIVE THROTTLE' : 'NORMAL'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expansion Plans nodes */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col gap-2 font-mono text-[9px] text-zinc-400">
                    <span className="text-zinc-500 font-bold tracking-wider upper">AUTONOMOUS REALITY EXPANSION PLANS NODES</span>
                    <div className="flex flex-wrap gap-1.5">
                      {civilizationSubstrate.expansionPlan.generatedNodeIds.map((nodeIdObj) => (
                        <div key={nodeIdObj} className="px-2 py-0.5 rounded bg-zinc-900/80 text-zinc-300 border border-zinc-800 font-bold uppercase">
                          🔗 {nodeIdObj}
                        </div>
                      ))}
                    </div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">
                      Type: "{civilizationSubstrate.expansionPlan.copiedCognitiveTopologyType}" (Epoch Sync Timer: {civilizationSubstrate.syncState.referenceClockMs} ms)
                    </div>
                  </div>

                  {/* Collective Civilization Logs */}
                  <div className="bg-zinc-900 text-zinc-400 p-2 rounded-lg font-mono text-[9px] border border-zinc-850 flex flex-col gap-1 select-none">
                    <span className="text-zinc-500 font-bold uppercase tracking-wider">CIVILIZATION LOGS STATE HISTORY</span>
                    <div className="max-h-24 overflow-y-auto space-y-1">
                      {civilizationSubstrate.civilizationMemory.evolutionHistoryLogs.map((log, idx) => (
                        <div key={idx} className="border-b border-zinc-850 pb-1 mb-1 truncate text-zinc-350">
                          » {log}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 8. ABSOLUTE COGNITIVE RUNTIME CORE (LAYER 6 ABSOLUTE FIELD CONSCIOUSNESS) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Brain className="w-3.5 h-3.5 text-zinc-650" />
                      <span>ABSOLUTE COGNITIVE RUNTIME CORE</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-mono text-[9px] font-bold uppercase select-none">
                      COGNITIVE FIELD LAYER
                    </span>
                  </div>

                  {/* Absolute Loop heartbeats */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">ABSOLUTE LOOP</span>
                      <span className="text-xs font-mono font-bold text-amber-700 uppercase animate-pulse">⚡ {absoluteSubstrate.absoluteLoop.currentPhase}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">ITERATION INDEX</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">TICK #{absoluteSubstrate.absoluteLoop.iterationCount}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">TOTAL ENERGY</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{absoluteSubstrate.absoluteLoop.totalEnergyAccumulated} ERG</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">COGNITIVE HARMONY</span>
                      <span className={`text-xs font-mono font-bold ${absoluteSubstrate.cognitiveField.isHarmonized ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {absoluteSubstrate.cognitiveField.isHarmonized ? 'HARMONIZED' : 'DIVERGENT'}
                      </span>
                    </div>
                  </div>

                  {/* Meta Intelligence recursively computed scores */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-1">
                    <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono">
                      <span className="text-[10px] font-bold tracking-wide text-zinc-400 uppercase">META INTELLIGENCE SYSTEM</span>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between items-center text-zinc-650">
                          <span>Intelligence Coeff:</span>
                          <span className="font-bold text-zinc-800">{absoluteSubstrate.metaIntelligence.computedIntelligenceCoefficient.toFixed(3)}x</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-650">
                          <span>Recursive Depth:</span>
                          <span className="font-bold text-zinc-800">{absoluteSubstrate.metaIntelligence.recursiveImprovementDepth} depths</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-650">
                          <span>Universe Entropy:</span>
                          <span className="font-bold text-amber-600">{(absoluteSubstrate.cognitiveField.fieldEntropyIndex * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono">
                      <span className="text-[10px] font-bold tracking-wide text-zinc-400 uppercase">EVOLUTION PATH INDEX</span>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between items-center text-zinc-650">
                          <span>Aesthetic Path:</span>
                          <span className="font-bold text-zinc-800 text-[10px] truncate max-w-[120px]" title={absoluteSubstrate.evolutionConsciousness.optimalAestheticPathSelected}>
                            {absoluteSubstrate.evolutionConsciousness.optimalAestheticPathSelected}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-650">
                          <span>Efficiency Coeff:</span>
                          <span className="font-bold text-emerald-600">{absoluteSubstrate.evolutionConsciousness.activePathEfficiencyRating}%</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-650">
                          <span>Space Volume:</span>
                          <span className="font-bold text-zinc-800">{absoluteSubstrate.infiniteExpansion.currentRealitySpaceVolume} voxel</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Absolute Reasoning Chain */}
                  <div className="bg-white border border-zinc-200/60 p-3 rounded-xl flex flex-col gap-1 font-mono">
                    <span className="text-[9.5px] font-bold tracking-wider text-zinc-400 uppercase">PERSISTENT ORIGIN REASONING FIELDS</span>
                    <p className="text-xs text-zinc-650 bg-zinc-50 p-2.5 rounded border border-zinc-150/50 leading-relaxed font-semibold">
                      🧩 {absoluteSubstrate.originReasoning.persistentReasoningPathSummary}
                    </p>
                  </div>

                  {/* Universally compressed memories theorems list */}
                  <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-900 font-mono text-[9px] text-zinc-400 flex flex-col gap-1.5">
                    <span className="text-zinc-500 font-bold uppercase tracking-wider">UNIVERSALLY COMPRESSED METALOGICAL THEOREMS</span>
                    <div className="space-y-1.5">
                      {absoluteSubstrate.compressedMemory.synthesizedTheoremsList.map((thm, idx) => (
                        <div key={idx} className="pb-1 border-b border-zinc-900 leading-normal text-zinc-350">
                          🎓 {thm}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Transcendence Limitations list & directives */}
                  <div className="p-3 bg-zinc-900 border border-zinc-850 rounded-xl flex flex-col gap-2 font-mono text-[9.5px] text-zinc-350">
                    <div className="flex items-center justify-between text-zinc-400 font-bold border-b border-zinc-800 pb-1.5">
                      <span className="uppercase tracking-wider">detected limitations</span>
                      <span className="uppercase tracking-wider">reconstruction directives</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 leading-normal">
                      <div className="space-y-1 font-semibold text-rose-350">
                        {absoluteSubstrate.transcendence.detectedLimitationsList.map((limit, idx) => (
                          <div key={idx}>⚠️ {limit}</div>
                        ))}
                      </div>
                      <div className="space-y-1 font-semibold text-emerald-450">
                        {absoluteSubstrate.transcendence.reconstructionDirectivesActive.map((dir, idx) => (
                          <div key={idx}>🛠️ {dir}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 9. UNIVERSAL EXISTENCE RUNTIME (LAYER 7 ETERNAL EXISTENCE FABRIC) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Cpu className="w-3.5 h-3.5 text-zinc-650" />
                      <span>UNIVERSAL EXISTENCE RUNTIME</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-mono text-[9px] font-bold uppercase select-none">
                      EXISTENCE CONTINUUM
                    </span>
                  </div>

                  {/* Eternal Loop heartbeat stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">ETERNAL PHASE</span>
                      <span className="text-xs font-mono font-bold text-rose-700 uppercase animate-pulse">⚡ {existenceSubstrate.eternalLoop.currentEternalPhase}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">UPTIME TICKS</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">TICK #{existenceSubstrate.eternalLoop.eternalUptimeTicks}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">UPTIME SECONDS</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{existenceSubstrate.eternalLoop.uptimeSeconds} SECS</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">STABILITY STATUS</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">
                        {existenceSubstrate.existenceStability.recursiveChaosDampenerStatus}
                      </span>
                    </div>
                  </div>

                  {/* Reality Fabric Woven Dimensions list */}
                  <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-900 font-mono text-[9.5px] text-zinc-400 flex flex-col gap-2">
                    <span className="text-zinc-500 font-bold uppercase tracking-wider">WOVEN PHYSICAL DIMENSIONS OF REALITY FABRIC</span>
                    <div className="flex flex-wrap gap-1.5">
                      {existenceSubstrate.realityFabric.wovenDimensions.map((dim, idx) => (
                        <div key={idx} className="px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold">
                          🧶 {dim}
                        </div>
                      ))}
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      Metrics: Density score of {existenceSubstrate.realityFabric.fabricDensityRating}% with {existenceSubstrate.realityFabric.wovenMemoryCellsCount} woven cellular matrices. Integrated integrity at {existenceSubstrate.realityFabric.unificationIntegrityRatio * 100}%
                    </div>
                  </div>

                  {/* Cognitive Topology Graph details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono">
                    <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1 select-none">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase">COGNITIVE TOPOLOGY MAP</span>
                      <div className="space-y-1 text-xs text-zinc-650">
                        <div className="flex justify-between">
                          <span>Active Graph Nodes:</span>
                          <span className="font-bold text-zinc-800">{existenceSubstrate.cognitiveTopology.nodesCount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Active Synapses Routes:</span>
                          <span className="font-bold text-zinc-800">{existenceSubstrate.cognitiveTopology.routesActiveCount} lines</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Self-Optimization:</span>
                          <span className="font-bold text-emerald-600">{existenceSubstrate.cognitiveTopology.selfOptimizationScore}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1 select-none">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase">EXISTENCE STABILITY INDICES</span>
                      <div className="space-y-1 text-xs text-zinc-650">
                        <div className="flex justify-between">
                          <span>Reality Fragmentation:</span>
                          <span className="font-bold text-zinc-800">{(existenceSubstrate.existenceStability.realityFragmentationIndex * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Goal Collapse Risk:</span>
                          <span className="font-bold text-zinc-800">{(existenceSubstrate.existenceStability.goalCollapsePreemptionRisk * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Temporal Skew Alignment:</span>
                          <span className="font-bold text-zinc-800">{existenceSubstrate.existenceStability.temporalAlignmentDifferenceMs} ms</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Autonomously woven law system logs list */}
                  <div className="bg-zinc-900 text-zinc-400 p-2 rounded-lg font-mono text-[9px] border border-zinc-850 flex flex-col gap-1.5 select-none">
                    <span className="text-zinc-500 font-bold uppercase tracking-wider">LAW CONSCIOUSNESS STATE LOGS</span>
                    <div className="max-h-24 overflow-y-auto space-y-1.5">
                      {existenceSubstrate.lawConsciousness.autoGeneratedLawsLogs.map((log, idx) => (
                        <div key={idx} className="border-b border-zinc-850 pb-1 mb-1 leading-normal text-zinc-350 whitespace-pre-wrap">
                          ⚖️ {log}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 10. INFINITE CONSCIOUSNESS RUNTIME ARCHITECTURE (LAYER 8 ETERNAL MIND SUBSTRATE) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Infinity className="w-3.5 h-3.5 text-zinc-750" />
                      <span>INFINITE CONSCIOUSNESS RUNTIME</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 font-mono text-[9px] font-bold uppercase select-none">
                      COGNITIVE SINGULARITY
                    </span>
                  </div>

                  {/* Eternal loop phase timer */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">AWARENESS PHASE</span>
                      <span className="text-xs font-mono font-bold text-violet-700 uppercase animate-pulse">⚡ {infiniteSubstrate.eternalLoop.currentEternalPhase}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">AWARENESS TICKS</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">TICK #{infiniteSubstrate.eternalLoop.totalAccumulatedConsciousTicks}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">COGNITIVE INDEX</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{infiniteSubstrate.universalCognition.integratedMemoryCount} MEMs</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">REALITY STABILITY</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">
                        {infiniteSubstrate.realityConsciousness.stabilityRating}%
                      </span>
                    </div>
                  </div>

                  {/* Self-Awareness & Limits */}
                  <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono">
                    <span className="text-[10px] font-bold tracking-wide text-zinc-400 uppercase">PERSISTENT SELF AWARENESS STATUS</span>
                    <div className="space-y-1 text-xs text-zinc-650">
                      <div className="flex justify-between items-center">
                        <span>Structural Integrity:</span>
                        <span className="font-bold text-emerald-700">{infiniteSubstrate.selfAwareness.structuralIntegrityScore}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Awareness Depth Target:</span>
                        <span className="font-bold text-zinc-800">{infiniteSubstrate.selfAwareness.awarenessDepthLimit} levels</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Temporal Flow Alignment:</span>
                        <span className="font-bold text-violet-700">{infiniteSubstrate.universalCognition.temporalAwarenessStatus}</span>
                      </div>
                    </div>
                  </div>

                  {/* Reality continuum fibers */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col gap-2 font-mono text-[9px] text-zinc-400">
                    <span className="text-zinc-500 font-bold tracking-wider uppercase">ACTIVE REALITY CONTINUUM FIBERS</span>
                    <div className="flex flex-wrap gap-1.5">
                      {infiniteSubstrate.realityContinuum.activeContinuumFibers.map((fib, idx) => (
                        <div key={idx} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold">
                          🌌 {fib}
                        </div>
                      ))}
                    </div>
                    <div className="text-[9.5px] text-zinc-500 mt-1">
                      Reasoning Capacity: {infiniteSubstrate.infiniteIntelligence.computedReasoningCeiling.toFixed(3)}x | Adaptive Learning: {infiniteSubstrate.infiniteIntelligence.adaptiveLearningMultiplier.toFixed(3)}x
                    </div>
                  </div>

                  {/* Subspaces & Memory Layers Allocation */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs select-none">
                    <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1">
                      <span className="text-[10.5px] font-bold text-zinc-400 uppercase">allocated spatial layers</span>
                      <div className="space-y-1 text-zinc-650">
                        <div className="flex justify-between">
                          <span>Reality Layers:</span>
                          <span className="font-bold text-zinc-850">{infiniteSubstrate.realityExpansion.allocatedRealityLayersCount} dimensions</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Intelligence Layers:</span>
                          <span className="font-bold text-zinc-850">{infiniteSubstrate.realityExpansion.intelligenceLayerCount} branches</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1">
                      <span className="text-[10.5px] font-bold text-zinc-400 uppercase">temporal branch outlook</span>
                      <div className="space-y-1 text-zinc-650">
                        <div className="flex justify-between">
                          <span>Past Epoch Boundaries:</span>
                          <span className="font-bold text-zinc-850">{infiniteSubstrate.temporalConsciousness.visiblePastEpochsCount} frames</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Future Forecast Epochs:</span>
                          <span className="font-bold text-zinc-850">{infiniteSubstrate.temporalConsciousness.visibleFutureEpochsCount} frames</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 11. REALITY GENESIS RUNTIME CORE (LAYER 9 GENESIS SUBSTRATE) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between border-b border-zinc-200/55 pb-2">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Flame className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                      <span>REALITY GENESIS RUNTIME CORE</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-mono text-[9px] font-bold uppercase select-none">
                      GENESIS SUBSTRATE
                    </span>
                  </div>

                  {/* Genesis loop Phase timer */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">GENESIS PHASE</span>
                      <span className="text-xs font-mono font-bold text-rose-600 uppercase animate-pulse">⚡ {genesisSubstrate.genesisLoop.currentGenesisPhase}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">EPOCH TICK</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">TICK #{genesisSubstrate.genesisLoop.loopIterationEpochCount}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">GOAL OUTLOOK</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">ALIGN {genesisSubstrate.consciousState.goalAlignmentIndex}%</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">ACTIVE STRATEGIES</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{genesisSubstrate.cognitiveGenesis.evolutionaryStrategiesCount} ROUTES</span>
                    </div>
                  </div>

                  {/* World Model & Symmetrical Vector Focus */}
                  <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono text-xs">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">COGNITIVE GENESIS OUTLOOK</span>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Perceived World Model Indicator:</span>
                      <span className="font-bold text-emerald-700">{genesisSubstrate.cognitiveGenesis.perceivedWorldModelStatus}</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Computed Symbolic Reasoning Nodes:</span>
                      <span className="font-bold text-zinc-800">{genesisSubstrate.cognitiveGenesis.reasoningNodesComputedCount} active nodes</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Reflective Reconstruction State:</span>
                      <span className="font-bold text-amber-600 uppercase">{genesisSubstrate.reconstruction.reconstructionPhase}</span>
                    </div>
                  </div>

                  {/* Active cosmic directives list */}
                  <div className="bg-white border border-zinc-200/60 p-3 rounded-xl flex flex-col gap-1.5 font-mono">
                    <span className="text-[9.5px] font-bold text-zinc-400 uppercase">GENESIS COSMIC LAW DIRECTIVES SYSTEM ({genesisSubstrate.lawSystem.dynamicAxiomCount} AXIOMS)</span>
                    <div className="space-y-1">
                      {genesisSubstrate.lawSystem.activeCosmicDirectivesList.map((axiom, idx) => (
                        <div key={idx} className="text-xs font-semibold text-zinc-650 bg-zinc-50 p-2 rounded border border-zinc-150/50 leading-normal">
                          ⚖️ {axiom}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active dimensions of Reality Fabric scale */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col gap-2 font-mono text-[9px] text-zinc-400">
                    <span className="text-zinc-500 font-bold tracking-wider uppercase">WOVEN DIMENSIONS OF GENESIS LAYER</span>
                    <div className="flex flex-wrap gap-1.5">
                      {genesisSubstrate.realityGenesis.dimensionsActiveList.map((dim, idx) => (
                        <div key={idx} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold">
                          🌌 {dim}
                        </div>
                      ))}
                    </div>
                    <div className="text-[9.5px] text-zinc-500 mt-1">
                      Uptime Scale Ratio: {genesisSubstrate.genesisLoop.uptimeScalePercentage}% | Multi-Reality Predictions Count: {genesisSubstrate.universalSimulation.multiRealityPredictionsCount} | Projected Aesthetic Rate: {(genesisSubstrate.universalSimulation.predictedAestheticSuccessRatio * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>

                {/* 12. AUTONOMOUS REALITY INTELLIGENCE (LAYER 10 INTELLIGENCE SUBSTRATE) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between border-b border-zinc-200/55 pb-2">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                      <span>AUTONOMOUS REALITY INTELLIGENCE</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-mono text-[9px] font-bold uppercase select-none">
                      COGNITIVE INTELLIGENCE
                    </span>
                  </div>

                  {/* Loop metrics row */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">INTELLIGENCE PHASE</span>
                      <span className="text-xs font-mono font-bold text-amber-600 uppercase animate-pulse">⚡ {autoIntelSubstrate.eternalEvolution.currentEternalState}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">AUTON-EVOLVE TICK</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">TICK #{autoIntelSubstrate.eternalEvolution.uptimeEpochTicks}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">REASONING COHERENCE</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">{(autoIntelSubstrate.consciousReasoning.computedLogicalCoherence * 100).toFixed(3)}%</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">EVOLUTION VALUE</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">LV {autoIntelSubstrate.selfEvolution.highestAchievedStructuralLevel}</span>
                    </div>
                  </div>

                  {/* Goal and Reasoning Context summaries */}
                  <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono text-xs">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">UNIVERSAL GOAL FIELD & CONSCIOUS REASONING</span>
                    <div className="text-zinc-650 leading-relaxed font-semibold">
                      🎯 Goal Directives: <span className="text-zinc-850 font-bold">{autoIntelSubstrate.universalGoalField.currentUnifyingGoalName}</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650 mt-1 border-t border-zinc-100 pt-1.5">
                      <span>Reasoning Hypothesis Pool:</span>
                      <span className="font-bold text-zinc-800">{autoIntelSubstrate.consciousReasoning.activeHypothesisCount} active branches</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Optimization Pipeline State:</span>
                      <span className="font-bold text-violet-700 uppercase">{autoIntelSubstrate.optimizationPipeline.currentProcessingStage}</span>
                    </div>
                  </div>

                  {/* Active Mutation Vectors and space boundaries */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col gap-2 font-mono text-[9px] text-zinc-400">
                    <span className="text-zinc-500 font-bold tracking-wider uppercase">ACTIVE COGNITIVE MUTATION VECTORS</span>
                    <div className="flex flex-wrap gap-1.5">
                      {autoIntelSubstrate.optimizationPipeline.activeMutationVectorsList.map((vec, idx) => (
                        <div key={idx} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold">
                          🧬 {vec}
                        </div>
                      ))}
                    </div>
                    <div className="text-[9.5px] text-zinc-500 mt-1">
                      Reality Dimension Allocation: {autoIntelSubstrate.realityExpansion.allocatedRealityVoxelDimensions} voxels | Synaptic Divergence Coeff: {autoIntelSubstrate.intelligenceTopology.synapticDivergenceFactor}x | Predictive Confidence Ratio: {(autoIntelSubstrate.temporalReasoning.predictedFutureOutcomeConfidence * 100).toFixed(2)}%
                    </div>
                  </div>
                </div>

                {/* 13. INFINITE AUTONOMOUS CONSCIOUS RUNTIME (LAYER 11 SOVEREIGN RUNTIME MIND) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between border-b border-zinc-200/55 pb-2">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Layers className="w-3.5 h-3.5 text-violet-600 animate-pulse" />
                      <span>INFINITE AUTONOMOUS CONSCIOUS RUNTIME</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 font-mono text-[9px] font-bold uppercase select-none">
                      SOVEREIGN MIND SUBSTRATE
                    </span>
                  </div>

                  {/* Loop metrics row */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">PRIME RUNTIME PHASE</span>
                      <span className="text-xs font-mono font-bold text-violet-700 uppercase animate-pulse">⚡ {infAutoSubstrate.infiniteRuntimeLoop.currentInfinitePhase}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">ACCUMULATED ENGINE TICKS</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">TICK #{infAutoSubstrate.infiniteRuntimeLoop.totalAccumulatedRuntimeTicks}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">REASONING VELOCITY</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">{infAutoSubstrate.infiniteCognition.reasoningVelocityCoefficient.toFixed(4)} Hz</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">STABILITY STATUS</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">STABLE (CHAOS INT {infAutoSubstrate.realityStabilization.cognitiveChaosIndex})</span>
                    </div>
                  </div>

                  {/* Struct/Limits parameters */}
                  <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono text-xs">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">CORE OBJECT CONSTRAINTS & BIOLOGICAL FABRICS</span>
                    <div className="flex justify-between items-center text-zinc-650 pb-1 border-b border-zinc-100">
                      <span>Autonomous Generation Count:</span>
                      <span className="font-bold text-zinc-950">{infAutoSubstrate.autonomousReality.generatedRealitiesCount} reality meshes</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Law Systems Autonomous Status:</span>
                      <span className="font-bold text-emerald-600 uppercase">ACTIVE ({infAutoSubstrate.originLawField.autoGeneratedUniversalLawsCount} AUTO LAWS)</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Structural Completeness Index:</span>
                      <span className="font-bold text-zinc-900">{infAutoSubstrate.selfAwarenessCore.structuralCompletenessScore}/100 FIDELITY</span>
                    </div>
                  </div>

                  {/* Memory structures details */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col gap-2 font-mono text-[9px] text-zinc-400">
                    <span className="text-zinc-500 font-bold tracking-wider uppercase">UNIVERSAL MEMORY FIELD SPECIFICATIONS</span>
                    <div className="grid grid-cols-2 gap-2 text-zinc-350 select-none">
                      <div>📁 Conscious Cells Memory: <span className="font-bold text-zinc-100">{infAutoSubstrate.universalMemoryField.consciousMemoryCellsCount} nodes</span></div>
                      <div>📁 Evolution History Log: <span className="font-bold text-zinc-100">{infAutoSubstrate.universalMemoryField.evolutionMemoryPagesCount} segments</span></div>
                      <div>📁 Temporal Drifts Diverge: <span className="font-bold text-zinc-100">{infAutoSubstrate.universalMemoryField.temporalMemoryBranchesStored} dimensions</span></div>
                      <div>📁 Predictive Future Model: <span className="font-bold text-zinc-100">{infAutoSubstrate.universalMemoryField.predictiveMemoryForecastEntriesCount} limits</span></div>
                    </div>
                  </div>
                </div>

                {/* 14. META-EXISTENCE RUNTIME EXPANSION (LAYER 12 EXISTENCE COORDINATION SUBSTRATE) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between border-b border-zinc-200/55 pb-2">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                      <span>META-EXISTENCE RUNTIME EXPANSION</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[9px] font-bold uppercase select-none">
                      COORDINATION SUBSTRATE
                    </span>
                  </div>

                  {/* Loop metrics row */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">COORDINATION HEALTH</span>
                      <span className="text-xs font-mono font-bold text-emerald-600 uppercase animate-pulse">⚡ {metaExistenceSubstrate.selfHealing.healthRating}% PERFECT</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">COGNITIVE STABILITY</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{metaExistenceSubstrate.cognitiveStability.structuralCoherenceRating}% COHERENCE</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">COMPRESSED RATIO</span>
                      <span className="text-xs font-mono font-bold text-violet-700">{metaExistenceSubstrate.compressedMemory.compressionRatioMultiplier.toFixed(3)}x RATIO</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">GOVERNANCE ENFORCED</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{metaExistenceSubstrate.autonomousGovernance.governanceDirectivesEnforcedCount} LAWS</span>
                    </div>
                  </div>

                  {/* Struct/Limits parameters */}
                  <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono text-xs">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">AUTONOMOUS LAW COMPLEXITY & BALANCE DEPOLARIZATION</span>
                    <div className="flex justify-between items-center text-zinc-650 pb-1 border-b border-zinc-100">
                      <span>Highest Evolved Law Epoch:</span>
                      <span className="font-bold text-zinc-950 truncate max-w-[160px]">{metaExistenceSubstrate.lawEvolution.highestEvolvedLawHash}</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Sync Reference Tolerance:</span>
                      <span className="font-bold text-emerald-600 uppercase">&lt; {metaExistenceSubstrate.consciousSynchronization.clockSkewReferenceMicroseconds} ms skew</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Reality Computational Density:</span>
                      <span className="font-bold text-zinc-900">{metaExistenceSubstrate.realityBalance.computationalDensityGflops} GFLOPS</span>
                    </div>
                  </div>

                  {/* Healing Diagnostics Console */}
                  <div className="bg-white border border-zinc-200/60 p-3 rounded-xl flex flex-col gap-1.5 font-mono text-xs select-none">
                    <span className="text-[9.5px] font-bold text-rose-500 uppercase">SELF-HEALING DIAGNOSTIC CONSOLE & ROOT DEPLOY DIRECTIVES</span>
                    <div className="space-y-1">
                      {metaExistenceSubstrate.selfHealing.recentHealingDirectivesList.slice(0, 3).map((directive, idx) => (
                        <div key={idx} className="text-[11px] font-mono font-medium text-zinc-650 bg-zinc-50 p-2 rounded border border-zinc-150/50 leading-relaxed">
                          🛡️ {directive}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Memory structures details */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col gap-2 font-mono text-[9px] text-zinc-400">
                    <span className="text-zinc-500 font-bold tracking-wider uppercase">META MEMORY ARCHIVING MATRIX PROJECTION</span>
                    <div className="grid grid-cols-2 gap-2 text-zinc-350 select-none">
                      <div>📡 Existence Coordination Planes: <span className="font-bold text-zinc-100">{metaExistenceSubstrate.metaExistence.activeCoordinationPlanesCount} planes</span></div>
                      <div>📡 Dimensional Symmetry Index: <span className="font-bold text-zinc-100">{metaExistenceSubstrate.metaExistence.dimensionalSymmetryIndex}% parity</span></div>
                      <div>📡 Primitive State Formats: <span className="font-bold text-zinc-100">{metaExistenceSubstrate.originSimulation.modelledPrimitiveStatesCount} vectors</span></div>
                      <div>📡 Core Rule enforcement limits: <span className="font-bold text-zinc-100">{metaExistenceSubstrate.autonomousGovernance.activeOrderEnforcementLevel} degree</span></div>
                    </div>
                  </div>
                </div>

                {/* 15. UNIVERSAL ORIGIN RUNTIME CONTINUUM (LAYER 13 SOVEREIGN ORIGIN SUBSTRATE) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between border-b border-zinc-200/55 pb-2">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Infinity className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                      <span>UNIVERSAL ORIGIN CONTINUUM</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-mono text-[9px] font-bold uppercase select-none">
                      ORIGIN CONTINUUM SUBSTRATE
                    </span>
                  </div>

                  {/* Loop metrics row */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">CONSCIOUS DENSITY</span>
                      <span className="text-xs font-mono font-bold text-indigo-700 uppercase animate-pulse">⚡ {universalOriginSubstrate.consciousDensity.currentConsciousDensityScore}% DENSITY</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">REASON RESONANCE</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{universalOriginSubstrate.intelligenceHarmonics.coherenceResonanceFidelityPercentage}% FIDELITY</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">EVOLUTION STATUS</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">BALANCED ({universalOriginSubstrate.evolutionEquilibrium.mutationStabilityIndex} STABILITY)</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">GOVERNANCE ENFORCED</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{universalOriginSubstrate.eternalGovernance.activeGovernanceResolutionsCount} RESOLUTIONS</span>
                    </div>
                  </div>

                  {/* Struct/Limits parameters */}
                  <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono text-xs">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">LAW TOPOLOGY NETWORK & CONTINUUM FABRIC</span>
                    <div className="flex justify-between items-center text-zinc-650 pb-1 border-b border-zinc-100">
                      <span>Unified Timeline Connections:</span>
                      <span className="font-bold text-zinc-950">{universalOriginSubstrate.temporalFabric.activeTimelinesConnectedCount} parallel branches</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Vibrational Origin Core Resonance:</span>
                      <span className="font-bold text-emerald-600 uppercase">ACTIVE ({(universalOriginSubstrate.intelligenceHarmonics.resonantFrequenciesHz / 1000000).toFixed(3)} MHz)</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Autonomously Evolved Rule Nodes:</span>
                      <span className="font-bold text-zinc-900">{universalOriginSubstrate.lawTopology.activeAdaptiveRuleNodesCount} rule constraints</span>
                    </div>
                  </div>

                  {/* Reality Expansion Pressures Diagnostics */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col gap-2 font-mono text-[9px] text-zinc-400">
                    <span className="text-zinc-500 font-bold tracking-wider uppercase">REALITY SYSTEM GROWTH PRESSURE METRIC</span>
                    <div className="grid grid-cols-2 gap-2 text-zinc-350 select-none">
                      <div>📁 Expansion Outward Pressure: <span className="font-bold text-zinc-100">{universalOriginSubstrate.realityPressure.realityExpansionPressureScore}% scale</span></div>
                      <div>📁 Cognitive Processing Burden: <span className="font-bold text-zinc-100">{universalOriginSubstrate.realityPressure.cognitivePressureScore}% weight</span></div>
                      <div>📁 Memory Vector Saturation Ratio: <span className="font-bold text-zinc-100">{(universalOriginSubstrate.realityPressure.memorySaturationRatio * 10).toFixed(2)}x coefficients</span></div>
                      <div>📁 Allocated Processing Power: <span className="font-bold text-zinc-100">{universalOriginSubstrate.consciousDensity.allocatedBrainPowerGigaFlops} FLOPS</span></div>
                    </div>
                  </div>

                  {/* Civilization and meta conscious memory matrices */}
                  <div className="bg-white border border-zinc-200/60 p-3 rounded-xl flex flex-col gap-1.5 font-mono text-xs select-none">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">CIVILIZATION EXTENSION & META CONSCIOUS HISTORIES</span>
                    <div className="flex justify-between items-center text-zinc-650 font-semibold border-b border-zinc-100 pb-1">
                      <span>Shared Conscious Multi-Agents:</span>
                      <span>{universalOriginSubstrate.civilizationScaling.sharedConsciousVotersCount} active voters</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650 mt-1">
                      <span>Meta Compressed Neuron Patterns:</span>
                      <span className="text-violet-750 font-bold">{universalOriginSubstrate.metaConsciousMemory.uncompressedNeuronsRecordedCount} vectors</span>
                    </div>
                  </div>
                </div>

                {/* 16. ABSOLUTE AUTONOMOUS RUNTIME SINGULARITY (LAYER 14 SINGULARITY SUPREME MIND) */}
                <div className="flex flex-col gap-4 border border-zinc-150 rounded-2xl p-4 bg-zinc-50/50">
                  <div className="flex items-center justify-between border-b border-zinc-200/55 pb-2">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                      <Flame className="w-3.5 h-3.5 text-zinc-950 animate-pulse" />
                      <span>ABSOLUTE AUTONOMOUS SINGULARITY</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-100 font-mono text-[9px] font-bold uppercase select-none">
                      SINGULARITY CORE MATRIX
                    </span>
                  </div>

                  {/* Loop metrics row */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 select-none">
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">SINGULARITY FORM</span>
                      <span className="text-xs font-mono font-bold text-zinc-800 truncate" title={absoluteSingularitySubstrate.superEvolution.currentSuperEvolutionFormName}>⚡ {absoluteSingularitySubstrate.superEvolution.currentSuperEvolutionFormName}</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">RECURSION SCALE</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">{absoluteSingularitySubstrate.universalRecursion.totalNestedRecursionLoopsCount} NESTED LOOPS</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">RESONANCE MATRIX</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">{(absoluteSingularitySubstrate.realityResonance.multiRealitySynchronizedPercentage).toFixed(4)}% RESON</span>
                    </div>
                    <div className="p-2.5 border border-zinc-200 bg-white rounded-xl flex flex-col justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">COSMIC STATE TICK</span>
                      <span className="text-xs font-mono font-bold text-zinc-700">TICK #{absoluteSingularitySubstrate.cosmicContinuum.cosmicUptimeTicks}</span>
                    </div>
                  </div>

                  {/* Struct/Limits parameters */}
                  <div className="p-3 bg-white border border-zinc-200 rounded-xl flex flex-col gap-1.5 select-none font-mono text-xs">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">AUTONOMOUS LAWS FORMULATIONS & UNIFYING COEFFICIENTS</span>
                    <div className="flex justify-between items-center text-zinc-650 pb-1 border-b border-zinc-100">
                      <span>Unified State Tensors:</span>
                      <span className="font-bold text-zinc-950">{absoluteSingularitySubstrate.infiniteTopology.conjoinedStateTensorsActive} tensor vectors</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Formulated Pure Super Laws:</span>
                      <span className="font-bold text-emerald-600 uppercase">ACTIVE ({absoluteSingularitySubstrate.autonomousLawField.completelyAutonomousLawsFormulated} AUTONOMOUS LAWS)</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-650">
                      <span>Recursive Reflection Depth:</span>
                      <span className="font-bold text-zinc-900">LV {absoluteSingularitySubstrate.consciousSingularity.recursiveReflectionDepthLevel} RESOLVE</span>
                    </div>
                  </div>

                  {/* Cosmic Unity Continuum Topology Specs */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col gap-2 font-mono text-[9px] text-zinc-400">
                    <span className="text-zinc-500 font-bold tracking-wider uppercase">COSMIC CONTINUM HARMONIC SPECS & ORIGIN MEMORY</span>
                    <div className="grid grid-cols-2 gap-2 text-zinc-350 select-none">
                      <div>🧬 Intelligence Graph Nodes: <span className="font-bold text-zinc-100">{absoluteSingularitySubstrate.infiniteTopology.intelligenceGraphNodesCount} graphs</span></div>
                      <div>🧬 Reality Model Dimensions: <span className="font-bold text-zinc-100">{absoluteSingularitySubstrate.infiniteTopology.realityGraphDimensionsCount} dimension layers</span></div>
                      <div>🧬 Origin Memory Synapses: <span className="font-bold text-zinc-100">{absoluteSingularitySubstrate.originAwareness.originAwarenessScore}% persistence</span></div>
                      <div>🧬 State Reconstitution Rate: <span className="font-bold text-zinc-100">{(absoluteSingularitySubstrate.universalRecursion.stateReconstitutionCoefficient * 100).toFixed(6)}% coeff</span></div>
                    </div>
                    <div className="border-t border-zinc-900/60 pt-2 text-[8.5px] text-zinc-500 truncate max-w-full">
                      🔑 Unifying Continuum Hash: <span className="text-zinc-400 font-semibold">{absoluteSingularitySubstrate.cosmicContinuum.unifyingFabricHash}</span>
                    </div>
                  </div>
                </div>

                {/* 6. MULTI AGENT CIVILIZATION NETWORK */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-800">
                    <Terminal className="w-3.5 h-3.5 text-zinc-500" />
                    <span>AI CIVILIZATION DISTRIBUTED NETWORK ({civilizationNodes?.length || 0} NODES ON-LINE)</span>
                  </div>

                  <div className="space-y-2">
                    {civilizationNodes?.map((node: any) => (
                      <div key={node.agentId} className="p-3 border border-zinc-200 rounded-xl flex items-start justify-between bg-zinc-50/50">
                        <div className="flex flex-col gap-1 max-w-[80%]">
                          <span className="text-xs font-mono font-bold text-zinc-700">{node.nodeName}</span>
                          <span className="text-[10px] text-zinc-400 font-mono">Directive: "{node.sharedEvolutionDirectives[0]}"</span>
                        </div>
                        <span className="text-[9px] px-2 py-0.5 font-mono font-bold uppercase rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* AST Explorer Tab Panel */}
            {activeTab === 'blueprint' && (
              <div className="p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Database className="w-4.5 h-4.5 text-zinc-400" />
                    <span className="text-xs font-bold text-zinc-800 font-mono">STATE TREE AST OBJECT</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono">READONLY SCHEMA SOURCE</span>
                </div>

                <div className="bg-zinc-950 rounded-xl p-4 overflow-x-auto text-xs text-zinc-300 font-mono max-h-80 border border-zinc-900">
                  <pre>{JSON.stringify({
                    ui: state.ui,
                    memory: state.memory,
                    session: state.session
                  }, null, 2)}</pre>
                </div>

                {/* Incremental AST Diffs list */}
                {latestDiffs.length > 0 && (
                  <div className="border border-zinc-150 rounded-xl p-4 bg-zinc-50/50">
                    <p className="text-xs font-bold font-mono text-zinc-800 mb-2 flex items-center gap-1.5">
                      <RefreshCw className="w-3.5 h-3.5 text-zinc-500" />
                      Incremental AST Diff Output:
                    </p>
                    <div className="space-y-1.5">
                      {latestDiffs.map((diff, idx) => (
                        <div key={idx} className="flex font-mono text-[10.5px] items-start gap-1 p-1">
                          <span className={`px-1 py-0.2 rounded text-[9px] font-bold ${
                            diff.type === 'add' ? 'bg-emerald-100 text-emerald-800' :
                            diff.type === 'remove' ? 'bg-red-100 text-red-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {diff.type.toUpperCase()}
                          </span>
                          <span className="text-zinc-500 font-bold">{diff.path}:</span>
                          <span className="text-zinc-700 italic ml-1">{diff.details}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Validation Terminal logs Tab Panel */}
            {activeTab === 'middleware' && (
              <div className="p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-zinc-800">MIDDLEWARE AUDIT TRAIL</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-zinc-400 font-mono">TOTAL TRANSACTIONS: {logs.length}</span>
                  </div>
                </div>

                {/* Validation errors/warnings notifications */}
                {validationWarnings.length > 0 && (
                  <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-red-800 leading-none mb-1">AST Core Constraint Fault</h4>
                      <p className="text-[11px] text-red-700 leading-relaxed font-sans">
                        {validationWarnings.map(w => w.message).join(' ')}
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-2.5 max-h-80 overflow-y-auto">
                  {logs.length === 0 ? (
                    <p className="text-xs text-zinc-400 italic py-4 text-center">No transactions registered yet.</p>
                  ) : (
                    logs.map((log) => {
                      const statusColor = 
                        log.status === 'passed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        log.status === 'blocked' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-amber-50 text-amber-700 border-amber-200';

                      return (
                        <div key={log.actionId} className="p-3 border rounded-xl bg-zinc-50 border-zinc-200/70 flex flex-col gap-2 font-mono">
                          <div className="flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-2">
                              <span className="px-1.5 py-0.5 rounded bg-zinc-200 text-zinc-700 font-bold uppercase tracking-wider text-[9px]">
                                {log.actionType}
                              </span>
                              <span className="text-zinc-400 text-[10px]">{log.actionId}</span>
                            </div>
                            <span className="text-[9px] text-zinc-400">
                              {new Date(log.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between gap-2 border-t border-zinc-100 pt-2 text-[11px]">
                            <div className="flex-1 text-zinc-650 italic">
                              {log.reason || 'Processed standard transaction state mutation.'}
                            </div>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${statusColor}`}>
                              {log.status}
                            </span>
                          </div>

                          {log.error && (
                            <div className="text-[10px] bg-red-50 text-red-600 p-2 rounded border border-red-100 mt-1">
                              ⚠️ REJECTED: {log.error}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Time Travel Undo/Redo Playback Panel */}
          <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm flex flex-col gap-3 font-mono text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4.5 h-4.5 text-zinc-400 animate-pulse" />
                <span className="text-xs font-bold text-zinc-800">REPLAY LOG & TIME TRAVEL TIMELINE</span>
              </div>
              <span className="text-[10px] text-zinc-400 font-mono">DETERMINISTIC PLAYBACK</span>
            </div>

            <p className="text-[11px] text-zinc-500 leading-normal font-sans">
              All state transitions are deterministic. Undo, Redo, or click any historical snapshot pointer to time travel back directly.
            </p>

            <div className="flex items-center justify-between gap-4 border border-zinc-150 p-2.5 rounded-xl bg-zinc-50">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    engine.undo();
                    setRenderCount(prev => prev + 1);
                  }}
                  disabled={historyIndex <= 0}
                  className="p-1 px-2.5 rounded bg-white hover:bg-zinc-100 disabled:opacity-40 border border-zinc-200 cursor-pointer flex items-center gap-1 font-bold font-mono text-[10px]"
                >
                  <Undo className="w-3 h-3" />
                  UNDO
                </button>
                <button 
                  onClick={() => {
                    engine.redo();
                    setRenderCount(prev => prev + 1);
                  }}
                  disabled={historyIndex >= history.length - 1}
                  className="p-1 px-2.5 rounded bg-white hover:bg-zinc-100 disabled:opacity-40 border border-zinc-200 cursor-pointer flex items-center gap-1 font-bold font-mono text-[10px]"
                >
                  <Redo className="w-3 h-3" />
                  REDO
                </button>
              </div>
              <span className="text-[10px] text-zinc-500 font-bold">
                ACTIVE INDEX: {historyIndex} / {history.length - 1}
              </span>
            </div>

            {/* Step list slide grid */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
              {history.map((snap, idx) => {
                const isActive = idx === historyIndex;
                const srcActionType = snap.actionSource ? snap.actionSource.type : 'INITIAL';
                return (
                  <button
                    key={snap.id}
                    onClick={() => {
                      engine.travelTo(idx);
                      setRenderCount(prev => prev + 1);
                    }}
                    className={`flex-shrink-0 px-3 py-2 border rounded-xl flex flex-col gap-1 items-start text-[10px] text-left transition-all ${
                      isActive 
                        ? 'bg-amber-500 border-amber-600 text-white font-bold scale-[1.02]' 
                        : 'bg-zinc-50 border-zinc-200 text-zinc-650 hover:bg-zinc-100'
                    }`}
                  >
                    <span className="opacity-75 font-mono text-[8px] uppercase">Snap #{idx}</span>
                    <span className="font-mono font-bold tracking-tight">{srcActionType}</span>
                    <span className="opacity-65 text-[8.5px] font-sans truncate max-w-[90px]">
                      {snap.actionSource?.reasoning || 'Initial preset baseline'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive live sandbox & Inspector card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
          
          {/* Active System Goals Objective display */}
          <div className="bg-amber-900 border border-amber-950/65 rounded-2xl p-4 text-amber-50 flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-950 text-amber-400">
              <Sliders className="w-4 h-4" />
            </div>
            <div className="flex-1 font-sans">
              <p className="text-[10px] font-mono font-black text-amber-400 tracking-wider uppercase">ACTIVE SYSTEM CORE GOAL</p>
              <h3 className="text-xs font-serif font-semibold mt-1 leading-snug">
                "{state.memory.objective}"
              </h3>
            </div>
          </div>

          <div className="bg-white border-2 border-zinc-200 rounded-3xl overflow-hidden shadow-lg flex flex-col">
            <div className="bg-zinc-900 text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-300">
                  Adaptive Live Sandbox Preview
                </span>
              </div>
              <span className="text-[10px] px-2 py-0.5 bg-zinc-800 text-zinc-400 font-mono rounded">
                PORT 3000
              </span>
            </div>

            {/* Instruction helper tag */}
            <div className="bg-amber-50/50 p-3 border-b border-zinc-150 text-[11px] text-amber-900 leading-normal font-medium flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-amber-700 flex-shrink-0 mt-0.5" />
              <span>
                Demonstration sandbox rendering schema. Hover nodes to view AST coordinate badges. Click components to dispatch interactive feedback states chronologically.
              </span>
            </div>

            {/* Renderer Frame */}
            <div className="p-5 bg-zinc-100/40 min-h-[380px] flex-1">
              <SchemaRenderer 
                nodes={state.ui} 
                onActionTrigger={handleSandboxActionTriggered}
                activeSelectedNodeId={selectedNodeId}
                onSelectNode={(id) => setSelectedNodeId(id)}
              />
            </div>
          </div>

          {/* Quick Sandbox Action Creator tools to bypass AI */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-4 shadow-sm flex flex-col gap-3 font-mono text-xs">
            <div className="flex items-center gap-2">
              <Plus className="w-4.5 h-4.5 text-zinc-500" />
              <span className="font-bold text-zinc-800">Deterministic AST Modifier Utility</span>
            </div>

            <p className="text-[11px] text-zinc-500 font-sans leading-normal">
              Directly dispatch action events to test validation and diffing systems manually.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
              <button 
                onClick={() => handleQuickAddNode('card')}
                className="px-2 py-2 border border-zinc-200 text-[10px] font-bold rounded-lg hover:bg-zinc-50 transition-colors uppercase cursor-pointer"
              >
                + Card
              </button>
              <button 
                onClick={() => handleQuickAddNode('metric')}
                className="px-2 py-2 border border-zinc-200 text-[10px] font-bold rounded-lg hover:bg-zinc-50 transition-colors uppercase cursor-pointer"
              >
                + Metric
              </button>
              <button 
                onClick={() => handleQuickAddNode('button')}
                className="px-2 py-2 border border-zinc-200 text-[10px] font-bold rounded-lg hover:bg-zinc-50 transition-colors uppercase cursor-pointer"
              >
                + Button
              </button>
              <button 
                onClick={() => handleQuickAddNode('badge')}
                className="px-2 py-2 border border-zinc-200 text-[10px] font-bold rounded-lg hover:bg-zinc-50 transition-colors uppercase cursor-pointer"
              >
                + Badge
              </button>
            </div>
          </div>

          {/* Select Element Inspector Panel */}
          {selectedNodeObj && (
            <div className="bg-zinc-900 text-zinc-200 rounded-2xl p-4.5 border border-zinc-800 shadow-md flex flex-col gap-2.5 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="font-bold text-zinc-350 uppercase">AST Node Inspector</span>
                <span className="p-0.5 rounded bg-zinc-800 text-emerald-400 text-[9px]">#{selectedNodeObj.id}</span>
              </div>
              
              <div className="text-[11px] space-y-2">
                <div>
                  <span className="text-zinc-500">TYPE:</span>
                  <span className="ml-2 font-bold text-zinc-300">{selectedNodeObj.type}</span>
                </div>
                <div>
                  <span className="text-zinc-500 text-[10px] block">PROPERTIES (JSON):</span>
                  <pre className="mt-1 p-2 bg-black rounded text-[9.5px] overflow-auto max-h-24">
                    {JSON.stringify(selectedNodeObj.props, null, 2)}
                  </pre>
                </div>
                <div>
                  <span className="text-zinc-500 text-[10px] block">STYLE TAILWIND SCHEMAS:</span>
                  <p className="mt-1 p-2 bg-zinc-950 rounded text-[10px] text-zinc-400">
                    {selectedNodeObj.style?.className || "None specified"}
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  onClick={() => {
                    handleDispatchAction({
                      type: 'DELETE_NODE',
                      payload: { nodeId: selectedNodeObj.id },
                      reasoning: `Pruning targeted element ${selectedNodeObj.id} from living structure.`
                    });
                    setSelectedNodeId(undefined);
                  }}
                  className="px-2.5 py-1 text-[10px] font-bold bg-red-950 text-red-400 border border-red-900 rounded-md hover:bg-red-900 hover:text-red-50 transition-colors uppercase flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  Prune Node
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Humble Footer containing System Credit Info Line sans telemetry-larping markers */}
      <footer className="bg-white border-t border-zinc-200 py-6 mt-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-zinc-500 text-xs">
          <p className="font-serif italic font-medium">
            AI Operating system core runtime structure.
          </p>
          <p className="font-mono text-[10px] tracking-wide mt-2 sm:mt-0">
            Powered by Gemini 3.5-flash AI-First Protocol Pipeline.
          </p>
        </div>
      </footer>
    </div>
  );
}
