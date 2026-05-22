import React from 'react';
import { SchemaNode } from '../types/runtime';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Sparkles, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface SchemaRendererProps {
  nodes: SchemaNode[];
  onActionTrigger: (id: string, actionName: string) => void;
  activeSelectedNodeId?: string;
  onSelectNode?: (id: string) => void;
}

/**
 * Adaptive Living Schema Renderer Core
 */
export const SchemaRenderer: React.FC<SchemaRendererProps> = ({ 
  nodes, 
  onActionTrigger,
  activeSelectedNodeId,
  onSelectNode
}) => {
  
  const renderNode = (node: SchemaNode): React.ReactNode => {
    const isSelected = activeSelectedNodeId === node.id;
    const selectionClass = isSelected ? "ring-2 ring-amber-500 ring-offset-2 scale-[1.01]" : "";
    
    // Fallback spacing classes if details are unspecified
    const gapClass = node.style?.gap || "gap-4";
    const roundedClass = node.style?.rounded || "rounded-xl";
    const bgClass = node.style?.bg || "";
    const paddingClass = node.style?.padding || "p-4";
    const marginClass = node.style?.margin || "m-0";
    const shadowClass = node.style?.shadow || "";

    const combinedClass = `relative group transition-all duration-200 ${selectionClass} ${node.style?.className || ''} ${paddingClass} ${marginClass} ${roundedClass} ${bgClass} ${shadowClass}`;

    // Target interaction trigger helper
    const handleNodeClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (onSelectNode) {
        onSelectNode(node.id);
      }
    };

    // Quick visual identifier tab for Sandbox inspection
    const NodeInspectorBadge = () => (
      <span className="absolute -top-2.5 -left-1.5 opacity-0 group-hover:opacity-100 bg-zinc-800 text-white text-[9px] font-mono px-1.5 py-0.5 rounded border border-zinc-700 pointer-events-none transition-opacity z-10 flex items-center gap-1 shadow">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
        {node.type}#{node.id.substring(0,6)}
      </span>
    );

    switch (node.type) {
      case 'container':
        return (
          <div 
            id={node.id}
            key={node.id} 
            className={`${combinedClass} flex flex-col`}
            onClick={handleNodeClick}
          >
            <NodeInspectorBadge />
            {node.children && node.children.map(child => renderNode(child))}
          </div>
        );

      case 'card':
        return (
          <div 
            id={node.id}
            key={node.id} 
            className={`border border-zinc-100 bg-white hover:border-zinc-300 ${combinedClass}`}
            onClick={handleNodeClick}
          >
            <NodeInspectorBadge />
            <div className="flex flex-col gap-1 mb-3">
              {node.props.title && (
                <h3 className="text-lg font-serif font-semibold text-zinc-900 tracking-tight flex items-center gap-1.5">
                  {node.props.title}
                </h3>
              )}
              {node.props.subtitle && (
                <p className="text-xs text-zinc-500 leading-relaxed font-sans">{node.props.subtitle}</p>
              )}
            </div>
            {node.children && node.children.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-2">
                {node.children.map(child => renderNode(child))}
              </div>
            )}
          </div>
        );

      case 'grid':
        return (
          <div 
            id={node.id}
            key={node.id} 
            className={`w-full ${combinedClass}`}
            onClick={handleNodeClick}
          >
            <NodeInspectorBadge />
            {node.props.title && (
              <h4 className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase mb-3 flex items-center gap-1">
                <span>::</span> {node.props.title}
              </h4>
            )}
            <div className={`grid ${gapClass} ${node.style?.className || 'grid-cols-1 md:grid-cols-3'}`}>
              {node.children && node.children.map(child => renderNode(child))}
            </div>
          </div>
        );

      case 'text':
        return (
          <div 
            id={node.id}
            key={node.id} 
            className={`cursor-pointer ${combinedClass}`}
            onClick={handleNodeClick}
          >
            <NodeInspectorBadge />
            <p className={`font-sans ${
              node.props.variant === 'primary' ? 'font-serif text-lg text-zinc-900' :
              node.props.variant === 'outline' ? 'font-mono text-xs tracking-wider text-amber-800' :
              'text-sm text-zinc-600'
            }`}>
              {node.props.label || 'Placeholder copy content'}
            </p>
          </div>
        );

      case 'button':
        const btnVariantClass = 
          node.props.variant === 'primary' ? 'bg-zinc-900 hover:bg-zinc-800 text-white' :
          node.props.variant === 'danger' ? 'bg-red-600 hover:bg-red-700 text-white' :
          node.props.variant === 'success' ? 'bg-emerald-600 hover:bg-emerald-700 text-white' :
          'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-200';

        return (
          <button
            id={node.id}
            key={node.id}
            className={`cursor-pointer inline-flex items-center justify-center gap-2 text-xs font-medium px-4 py-2 rounded-lg transition-all scale-100 hover:scale-[1.02] active:scale-95 ${btnVariantClass}`}
            onClick={(e) => {
              e.stopPropagation();
              onActionTrigger(node.id, node.props.label || 'click');
            }}
          >
            {node.props.label || 'Submit Action'}
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        );

      case 'badge':
        const badgeColors = 
          node.props.variant === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
          node.props.variant === 'danger' ? 'bg-red-50 text-red-700 border-red-200' :
          node.props.variant === 'primary' ? 'bg-amber-50 text-amber-800 border-amber-200' :
          'bg-zinc-100 text-zinc-600 border-zinc-200';

        return (
          <span
            id={node.id}
            key={node.id}
            className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full border ${badgeColors} ${combinedClass}`}
            onClick={handleNodeClick}
          >
            <Sparkles className="w-2.5 h-2.5" />
            {node.props.label || 'operational flag'}
          </span>
        );

      case 'image':
        return (
          <div 
            id={node.id}
            key={node.id}
            className={`overflow-hidden rounded-xl border border-zinc-100 bg-zinc-50 flex flex-col items-center justify-center ${combinedClass}`}
            onClick={handleNodeClick}
            style={{ minHeight: node.style?.height || '160px' }}
          >
            <NodeInspectorBadge />
            {node.props.imageUrl ? (
              <img 
                src={node.props.imageUrl} 
                alt={node.props.altText || "Runtime Asset"}
                className="w-full h-full object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center text-zinc-400">
                <p className="text-xs font-mono font-medium mb-1">🖼️ ACTIVE AST IMAGE CONTAINER</p>
                <p className="text-[10px] text-zinc-400">Props alt: {node.props.altText || "None specified"}</p>
              </div>
            )}
          </div>
        );

      case 'metric':
        const trendIcon = 
          node.props.metricTrend === 'up' ? <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> :
          node.props.metricTrend === 'down' ? <TrendingDown className="w-3.5 h-3.5 text-red-500" /> :
          <Minus className="w-3.5 h-3.5 text-zinc-400" />;

        const trendBg = 
          node.props.metricTrend === 'up' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
          node.props.metricTrend === 'down' ? 'bg-red-50 text-red-700 border-red-100' :
          'bg-zinc-50 text-zinc-500 border-zinc-100';

        return (
          <div
            id={node.id}
            key={node.id}
            className={`bg-zinc-50/50 hover:bg-zinc-50 border border-zinc-100 p-4 rounded-xl flex items-center justify-between ${combinedClass}`}
            onClick={handleNodeClick}
          >
            <NodeInspectorBadge />
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                {node.props.metricLabel || "Generic Metric"}
              </span>
              <span className="text-2xl font-serif font-bold text-zinc-800 tracking-tight">
                {node.props.metricValue || "0.00"}
              </span>
            </div>
            <div className={`p-1.5 rounded-lg border flex items-center justify-center ${trendBg}`}>
              {trendIcon}
            </div>
          </div>
        );

      case 'input':
        return (
          <div 
            id={node.id}
            key={node.id}
            className={`flex flex-col gap-1.5 ${combinedClass}`}
            onClick={handleNodeClick}
          >
            <NodeInspectorBadge />
            {node.props.label && (
              <label className="text-xs font-medium text-zinc-700 font-sans">{node.props.label}</label>
            )}
            <input 
              type="text" 
              placeholder={node.props.placeholder || "Enter parameters..."}
              className="w-full text-xs text-zinc-800 font-mono px-3 py-2 bg-zinc-50 hover:bg-zinc-100 focus:bg-white border border-zinc-200 focus:border-amber-500 focus:outline-none rounded-lg transition-colors"
              onChange={(e) => {
                onActionTrigger(node.id, `Input value updated: ${e.target.value}`);
              }}
            />
          </div>
        );

      case 'list':
        return (
          <div 
            id={node.id}
            key={node.id}
            className={`bg-zinc-50 border border-zinc-100 p-4 rounded-2xl flex flex-col gap-2 ${combinedClass}`}
            onClick={handleNodeClick}
          >
            <NodeInspectorBadge />
            {node.props.title && (
              <div className="flex items-center justify-between border-b border-zinc-200/65 pb-2">
                <span className="text-xs font-mono font-bold text-zinc-800">{node.props.title}</span>
                <span className="text-[10px] text-zinc-400 font-mono">AST array</span>
              </div>
            )}
            <div className="flex flex-col gap-1.5">
              {node.children && node.children.length > 0 ? (
                node.children.map(child => renderNode(child))
              ) : (
                <p className="text-xs text-zinc-400 italic">No list items defined inside AST node children</p>
              )}
            </div>
          </div>
        );

      default:
        return (
          <div 
            key={node.id} 
            className="p-3 border border-red-200 bg-red-50 text-red-600 text-xs rounded-xl"
          >
            Unsupported AST elements layout rendering coordinate: "{node.type}"
          </div>
        );
    }
  };

  if (nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50">
        <span className="text-3xl mb-2">📦</span>
        <h4 className="text-sm font-medium text-zinc-800 font-serif">Living Schema Sandbox is Empty</h4>
        <p className="text-xs text-zinc-400 mt-1 max-w-sm">
          Awaiting input prompt. The server-side Gemini gateway will generate action sequences that establish nodes in the active State AST.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-y-auto space-y-4">
      {nodes.map(node => renderNode(node))}
    </div>
  );
};
