import React from 'react';
import { 
  Terminal, 
  Cpu, 
  ShieldCheck, 
  RefreshCcw, 
  Activity, 
  Layers,
  ArrowRight
} from 'lucide-react';

interface ArchitectureModelProps {
  currentStage: 'idle' | 'ai_generation' | 'action_protocol' | 'middleware_validation' | 'diff_computation' | 'committed';
  middlewareStatus: 'passed' | 'blocked' | 'modified' | 'idle';
  telemetry: {
    actionsCounter: number;
    errorCount: number;
    featuresEnabled: Record<string, boolean>;
  };
}

export const ArchitectureModel: React.FC<ArchitectureModelProps> = ({ 
  currentStage, 
  middlewareStatus,
  telemetry
}) => {
  const steps = [
    {
      id: 'ai_generation',
      label: '1. AI GATEWAY',
      icon: <Terminal className="w-4 h-4" />,
      desc: 'Process prompt via Gemini 3.5-flash',
      activeColor: 'bg-amber-500 text-white'
    },
    {
      id: 'action_protocol',
      label: '2. ACTION ENGINE',
      icon: <Cpu className="w-4 h-4" />,
      desc: 'Output strict JSON action protocols',
      activeColor: 'bg-indigo-500 text-white'
    },
    {
      id: 'middleware_validation',
      label: '3. VALIDATION MIDDLEWARE',
      icon: <ShieldCheck className="w-4 h-4" />,
      desc: 'Verify constraints & script blockades',
      activeColor: middlewareStatus === 'blocked' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'
    },
    {
      id: 'diff_computation',
      label: '4. STATE & DIFF ENGINE',
      icon: <RefreshCcw className="w-4 h-4" />,
      desc: 'Recursive deep comparison details',
      activeColor: 'bg-purple-500 text-white'
    },
    {
      id: 'committed',
      label: '5. LIVING RENDERER',
      icon: <Layers className="w-4 h-4" />,
      desc: 'Dynamic AST node mounting',
      activeColor: 'bg-amber-600 text-white'
    }
  ];

  return (
    <div className="bg-zinc-900 border border-zinc-800 text-zinc-100 p-5 rounded-2xl shadow-xl flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-500 animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-widest text-zinc-300 uppercase">
            AI OPERATING SYSTEM RUNTIME PROCESS
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-mono text-[10px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-zinc-400">ENGINE: ACTIVE</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400 border border-zinc-800 px-2 py-0.5 rounded">
            <span>DISPATCHED:</span>
            <span className="text-amber-400 font-bold">{telemetry.actionsCounter}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-3">
        {steps.map((step, idx) => {
          const isActive = currentStage === step.id || (currentStage === 'committed' && step.id === 'committed');
          
          return (
            <React.Fragment key={step.id}>
              <div 
                className={`relative flex flex-col justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                  isActive 
                    ? `${step.activeColor} border-transparent ring-2 ring-amber-400/50 scale-[1.02] shadow-lg shadow-black/30` 
                    : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`p-1 rounded-lg ${isActive ? 'bg-black/15' : 'bg-zinc-900'}`}>
                    {step.icon}
                  </div>
                  <h5 className="text-[11px] font-mono tracking-wider font-bold">
                    {step.label}
                  </h5>
                </div>
                <p className={`text-[10px] leading-relaxed ${isActive ? 'text-zinc-100' : 'text-zinc-500'}`}>
                  {step.desc}
                </p>
                
                {/* Micro step execution indicators */}
                {isActive && (
                  <span className="absolute top-2 right-2 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                )}
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden xl:flex items-center justify-center self-center text-zinc-700">
                  <ArrowRight className={`w-4 h-4 ${isActive ? 'text-amber-500 animate-pulse' : ''}`} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
