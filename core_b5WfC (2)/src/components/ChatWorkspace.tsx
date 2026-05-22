import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, Send, RefreshCw, Undo, Grid, Type, Sliders, Palette, Clock, Check, HelpCircle, ArrowRight, Cloud
} from 'lucide-react';
import { ChatMessage, StoreSchema, HistoryVersion } from '../types';
import GoogleDriveCockpit from './GoogleDriveCockpit';

interface ChatWorkspaceProps {
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  generating: boolean;
  history: HistoryVersion[];
  onRevertHistory: (id: string) => void;
  schema: StoreSchema;
  onChangeSchema: (newSchema: StoreSchema) => void;
  onApplyImage?: (imageUrl: string) => void;
  onAddChatMessage?: (content: string) => void;
  workspaceSkin?: 'cyber' | 'mono';
}

export default function ChatWorkspace({
  messages,
  onSendMessage,
  generating,
  history,
  onRevertHistory,
  schema,
  onChangeSchema,
  onApplyImage,
  onAddChatMessage,
  workspaceSkin = 'cyber'
}: ChatWorkspaceProps) {
  const [inputValue, setInputValue] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'drive'>('chat');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const isMono = workspaceSkin === 'mono';

  // Auto scroll
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, generating]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || generating) return;
    onSendMessage(inputValue.trim());
    setInputValue('');
  };

  const starterTemplates = [
    { title: '北欧风精品咖啡馆', query: '做一个温馨质朴的北欧风手作精品咖啡店，主营单品手冲、燕麦特调咖啡和当天烘焙糕点。温暖色调。' },
    { title: '软萌猫咪好物铺', query: '设计一家可爱的马卡龙粉红猫咪萌宠用品馆。有柔软被铺、生肉冻干、猫咪罐头商品。' },
    { title: '黑金硬核数码专柜', query: '做一个炫酷黑金黑胶风格的智能数码店。主营金属快充配件、无线降噪耳机。' },
    { title: '素雅原木藤编家居', query: '做一个素雅中古风格的藤编原木家居陈列馆。主营手工编织单椅、中古大圆桌。' }
  ];

  return (
    <div className={`h-full flex flex-col border-r font-sans transition-colors duration-300 ${isMono ? 'bg-[#fcfcfc] text-zinc-900 border-zinc-200' : 'bg-zinc-950 text-zinc-350 border-zinc-850'}`}>
      
      {/* Brand Header */}
      <div className={`p-4 border-b flex items-center justify-between ${isMono ? 'border-zinc-200 bg-white' : 'border-zinc-850 bg-zinc-100/5 bg-zinc-950'}`}>
        <div className="flex items-center gap-2.5">
          <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-bold text-white shadow-md ${isMono ? 'bg-zinc-900' : 'bg-indigo-600 shadow-indigo-600/10'}`}>
            ✨
          </div>
          <div>
            <h1 className={`text-xs font-bold tracking-tight select-none ${isMono ? 'text-zinc-900' : 'text-zinc-100'}`}>
              AI 智能开店
            </h1>
            <p className={`text-[10px] ${isMono ? 'text-zinc-400' : 'text-zinc-500 font-medium'}`}>一句话构筑您的专属设计</p>
          </div>
        </div>
      </div>

      {/* Workspace Navigation Tabs Selector */}
      <div className={`flex border-b p-1 gap-1 ${isMono ? 'border-zinc-200 bg-zinc-100/50' : 'border-zinc-900 bg-zinc-950'}`}>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-1.5 text-center rounded-lg text-[11px] font-bold transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer 
            ${activeTab === 'chat' 
              ? (isMono ? 'bg-white text-zinc-950 border border-zinc-250 shadow-xs' : 'bg-zinc-900 text-white shadow-sm border border-zinc-800') 
              : (isMono ? 'text-zinc-400 hover:text-zinc-650' : 'text-zinc-500 hover:text-zinc-300')
            }
          `}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI 智能助理</span>
        </button>
        <button
          onClick={() => setActiveTab('drive')}
          className={`flex-1 py-1.5 text-center rounded-lg text-[11px] font-bold transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer
            ${activeTab === 'drive' 
              ? (isMono ? 'bg-white text-zinc-950 border border-zinc-250 shadow-xs' : 'bg-zinc-900 text-white shadow-sm border border-zinc-800') 
              : (isMono ? 'text-zinc-400 hover:text-zinc-650' : 'text-zinc-500 hover:text-zinc-300')
            }
          `}
        >
          <Cloud className="w-3.5 h-3.5" />
          <span>Google Drive 资产</span>
          <span className={`w-1.5 h-1.5 rounded-full ${isMono ? 'bg-zinc-900' : 'bg-emerald-500 animate-pulse'}`}></span>
        </button>
      </div>

      {activeTab === 'chat' ? (
        <>
          {/* Main chat log container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar bg-zinc-950/40">
            
            {/* Intro greeting */}
            <div className="p-4 bg-zinc-900/60 border border-zinc-900 rounded-lg space-y-3.5">
              <div className="flex items-center gap-2 text-indigo-400">
                <Sparkles className="h-4 w-4 animate-pulse" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">AI 原生一句话开店助理</h3>
              </div>
              <p className="text-xs leading-relaxed text-zinc-450 font-sans">
                输入您理想的主营品类与店铺风格。助理将秒级为您调和：<b>店名设计、品牌 Slogan、高精商品池、多端布局、专属色相倒角与中西英文字体配组。</b>
              </p>
              
              {/* Quick starter topics cards Grid */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                {starterTemplates.map((tpl, tIdx) => (
                  <button
                    key={tIdx}
                    disabled={generating}
                    onClick={() => onSendMessage(tpl.query)}
                    className="p-2 text-left rounded bg-zinc-950 border border-zinc-850 hover:border-zinc-700 disabled:opacity-50 transition-all text-[11px] group block text-zinc-300 shadow-sm text-wrap"
                  >
                    <div className="font-semibold group-hover:text-indigo-400 flex items-center gap-1 justify-between select-none">
                      <span>{tpl.title}</span>
                      <ArrowRight className="h-2.5 w-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Technical metrics HUD omitted to keep interface perfectly clean and professional */}

            {/* Message Log Thread */}
            <div className="space-y-4 font-sans">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role !== 'user' && (
                    <div className="h-7 w-7 rounded bg-indigo-950 border border-indigo-750/30 flex items-center justify-center font-bold text-indigo-400 text-xs flex-shrink-0">
                      AI
                    </div>
                  )}
                  
                  <div
                    className={`
                      max-w-[85%] rounded-lg p-3 text-xs leading-relaxed
                      ${msg.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-br-none' 
                        : 'bg-zinc-900 border border-zinc-850 text-zinc-300 rounded-bl-none'
                      }
                    `}
                  >
                    {msg.content}
                    
                    {/* Simulated timestamp */}
                    <div className={`text-[9px] mt-1.5 text-right select-none ${msg.role === 'user' ? 'text-indigo-300' : 'text-zinc-600'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}

              {generating && (
                <div className="flex gap-3 justify-start animate-fade-in">
                  <div className="h-7 w-7 rounded bg-indigo-950 border border-indigo-800/40 flex items-center justify-center font-bold text-indigo-400 text-xs flex-shrink-0 animate-pulse">
                    AI
                  </div>
                  <div className="bg-zinc-900 border border-zinc-850 p-3.5 rounded-lg rounded-bl-none text-xs space-y-2 max-w-[85%]">
                    <div className="flex items-center gap-2 text-indigo-400 font-semibold font-mono text-[10px]">
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      <span>正在流式注入店面数据结构 (JSON Schema)...</span>
                    </div>
                    <div className="space-y-1.5 pt-1 animate-pulse">
                      <div className="h-2 bg-zinc-800 w-48 rounded" />
                      <div className="h-2 bg-zinc-800 w-40 rounded" />
                      <div className="h-2 bg-zinc-805 w-32 rounded" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* TIME TRAVEL ENGINE LOGS (REVISION SNAPSHOTS) */}
            {history.length > 0 && (
              <div className="border-t border-zinc-850 pt-4 space-y-2.5">
                <h4 className="text-[10px] font-bold text-zinc-650 uppercase tracking-widest flex items-center gap-1 select-none">
                  <Clock className="h-3 w-3" />
                  <span>版本时光机 (点击一键回滚历史方案)</span>
                </h4>
                
                <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                  {history.map((h, hIdx) => (
                    <button
                      key={h.id}
                      onClick={() => onRevertHistory(h.id)}
                      className="w-full text-left p-2 rounded bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 hover:border-zinc-700 text-[10px] font-sans transition-colors block text-zinc-400 relative"
                    >
                      <div className="flex justify-between font-mono text-[9px] text-zinc-600 pb-1 border-b border-zinc-950 mb-1 font-bold">
                        <span>REVERSION P_{hIdx + 1}</span>
                        <span>{h.timestamp}</span>
                      </div>
                      <div className="truncate text-zinc-300 font-medium">✨ {h.description}</div>
                      <div className="flex gap-2 text-[9px] text-zinc-655 mt-1 text-zinc-500 font-mono">
                        <span>品牌名: {h.schema.shopName}</span>
                        <span>•</span>
                        <span>商品: {h.schema.products.length} 款</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Manual Input block */}
          <div className="p-3 border-t border-zinc-850 bg-zinc-950">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                required
                type="text"
                disabled={generating}
                placeholder={generating ? 'AI 正在全力智造店面中...' : '例如：“换成炫酷黑金黑胶风格”，或回车生成'}
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-md px-3 py-2 text-xs focus:outline-hidden focus:border-indigo-500 text-zinc-200 placeholder-zinc-700 font-sans"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                type="submit"
                disabled={generating || !inputValue.trim()}
                className="p-2 bg-indigo-600 hover:bg-indigo-750 disabled:opacity-40 rounded-md text-white transition-all outline-none flex-shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="flex justify-between text-[9px] text-zinc-650 mt-2 font-mono select-none px-1">
              <span>Esc 清除选定 | Tab 焦点移动</span>
              <span>按双击任意组件进行编辑</span>
            </div>
          </div>
        </>
      ) : (
        <div className={`flex-1 overflow-y-auto p-4 custom-scrollbar ${isMono ? 'bg-[#f6f6f6]' : 'bg-zinc-950/40'}`}>
          <GoogleDriveCockpit 
            currentSchema={schema} 
            onRestoreSchema={onChangeSchema} 
            onApplyImage={onApplyImage}
            onAddChatMessage={onAddChatMessage}
            workspaceSkin={workspaceSkin}
          />
        </div>
      )}

    </div>
  );
}
