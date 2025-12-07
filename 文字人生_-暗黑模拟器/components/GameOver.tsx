import React, { useState } from 'react';
import { PlayerStats, LogEntry } from '../types';
import { Skull, RotateCcw, ScrollText, X } from 'lucide-react';

interface GameOverProps {
  stats: PlayerStats;
  logs: LogEntry[];
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ stats, logs, onRestart }) => {
  const [showReview, setShowReview] = useState(false);

  // Simple summary generation
  const summary = logs.filter(l => l.type === 'event' || l.type === 'special').slice(-3).map(l => l.text);
  
  // Color mapping for review mode (reusing logic from GameInterface usually, but duplicated here for simplicity)
  const getLogColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'gain': return 'text-green-400';
      case 'loss': return 'text-red-400';
      case 'death': return 'text-red-600 font-bold';
      case 'event': return 'text-yellow-200';
      case 'special': return 'text-fuchsia-400 font-bold';
      default: return 'text-gray-400';
    }
  };

  if (showReview) {
    return (
      <div className="h-screen flex flex-col bg-black max-w-lg mx-auto border-x border-gray-900 animate-in fade-in duration-300">
        <header className="flex items-center justify-between p-4 border-b border-gray-800 bg-black/90 sticky top-0 z-10">
          <h2 className="text-white font-bold uppercase tracking-widest flex items-center gap-2">
            <ScrollText size={18} className="text-fuchsia-500"/>
            人生回溯
          </h2>
          <button 
            onClick={() => setShowReview(false)}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-sm">
          {logs.map((log) => (
            <div key={log.id} className={`break-words border-l-2 pl-3 py-1 ${
              log.type === 'special' ? 'border-fuchsia-500 bg-fuchsia-900/10' : 
              log.type === 'death' ? 'border-red-600 bg-red-900/10' :
              log.type === 'event' ? 'border-yellow-500/30' : 'border-gray-800'
            }`}>
              <span className="opacity-40 mr-2 text-xs select-none">[{log.age}岁]</span>
              <span className={getLogColor(log.type)}>{log.text}</span>
            </div>
          ))}
          <div className="text-center text-gray-600 text-xs py-8 uppercase tracking-widest">
            —— END OF LOG ——
          </div>
        </div>

        <footer className="p-4 bg-black border-t border-gray-800">
           <button
            onClick={onRestart}
            className="w-full py-3 bg-white hover:bg-red-500 text-black font-black uppercase tracking-[0.2em] rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw size={16} />
            重开一局
          </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-6 font-mono border-x border-gray-900 max-w-lg mx-auto">
      <div className="w-full space-y-8 text-center">
        
        <div className="space-y-4 animate-in fade-in zoom-in duration-500">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-900/20 text-red-600 mb-4 border border-red-900/50 shadow-[0_0_30px_rgba(220,38,38,0.2)]">
            <Skull size={48} />
          </div>
          <h1 className="text-5xl font-black text-white uppercase tracking-tighter">你死了</h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm">享年: {stats.age} 岁</p>
        </div>

        <div className="bg-[#111] p-6 rounded-lg border border-gray-800 text-left space-y-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gray-800/20 to-transparent pointer-events-none" />
          <h2 className="text-gray-400 text-xs uppercase border-b border-gray-800 pb-2 mb-2 flex justify-between">
            <span>临终记忆</span>
            <span className="text-gray-600">MEM-LOG-{stats.age}</span>
          </h2>
          <div className="space-y-2">
            {summary.map((text, i) => (
              <p key={i} className="text-gray-300 text-sm italic">"...{text}"</p>
            ))}
            <p className="text-red-400 text-sm mt-4 font-bold border-l-2 border-red-500 pl-2">
              {[...logs].reverse().find(l => l.type === 'death')?.text || logs[logs.length - 1]?.text || "意识连接已断开。"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
           <div className="p-2 border border-gray-800 rounded bg-gray-900/30">
             <span className="block text-gray-300 text-lg font-mono">{stats.Wealth}</span>
             最终家境
           </div>
           <div className="p-2 border border-gray-800 rounded bg-gray-900/30">
             <span className="block text-gray-300 text-lg font-mono">{stats.Charm}</span>
             最终颜值
           </div>
        </div>

        <div className="space-y-3 pt-4">
          <button
            onClick={() => setShowReview(true)}
            className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-gray-300 font-bold uppercase tracking-[0.1em] rounded-lg transition-all flex items-center justify-center gap-2 border border-gray-800"
          >
            <ScrollText size={18} />
            查看人生回溯
          </button>
          
          <button
            onClick={onRestart}
            className="w-full py-4 bg-white hover:bg-red-500 text-black hover:text-white font-black uppercase tracking-[0.2em] rounded-lg transition-all flex items-center justify-center gap-2 hover:scale-[1.02] shadow-lg shadow-white/10"
          >
            <RotateCcw size={18} />
            转世重开
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOver;