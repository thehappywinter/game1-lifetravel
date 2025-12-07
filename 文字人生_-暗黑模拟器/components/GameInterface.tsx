
import React, { useEffect, useRef } from 'react';
import { Brain, DollarSign, Dumbbell, Sparkles, HeartPulse, RefreshCw } from 'lucide-react';
import { LogEntry, PlayerStats, Attribute } from '../types';
import StatBar from './StatBar';

interface GameInterfaceProps {
  stats: PlayerStats;
  logs: LogEntry[];
  onNextYear: () => void;
  onRestart: () => void; // Added for convenience during dev/testing mostly
}

const GameInterface: React.FC<GameInterfaceProps> = ({ stats, logs, onNextYear }) => {
  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Color mapping based on log type
  const getLogColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'gain': return 'text-green-400';
      case 'loss': return 'text-red-400';
      case 'death': return 'text-red-600 font-bold bg-red-900/10 p-2 rounded border border-red-900/50';
      case 'event': return 'text-yellow-200';
      case 'special': return 'text-fuchsia-400 font-bold border-l-2 border-fuchsia-500 pl-2 animate-pulse'; // Weird/Rare events
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-black border-x border-gray-900 relative">
      
      {/* Top Stats Header */}
      <header className="flex-none p-4 bg-black/90 backdrop-blur-sm border-b border-gray-800 z-10 sticky top-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-gray-500 text-xs uppercase tracking-widest">年龄</span>
            <span className="text-3xl font-mono text-white">{stats.age} 岁</span>
          </div>
          <div className="flex items-center gap-2">
             <HeartPulse className={stats.Strength < 20 ? 'text-red-500 animate-pulse' : 'text-green-600'} size={20}/>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-x-6 gap-y-3">
          <StatBar label="颜值" value={stats[Attribute.CHARM]} icon={Sparkles} color="text-purple-400" />
          <StatBar label="智力" value={stats[Attribute.INTELLECT]} icon={Brain} color="text-blue-400" />
          <StatBar label="体质" value={stats[Attribute.STRENGTH]} icon={Dumbbell} color="text-red-400" />
          <StatBar label="家境" value={stats[Attribute.WEALTH]} icon={DollarSign} color="text-yellow-400" />
        </div>
      </header>

      {/* Main Scrollable Log Area */}
      <main className="flex-grow overflow-y-auto p-4 space-y-3 font-mono text-sm leading-relaxed scroll-smooth">
        {logs.map((log) => (
          <div key={log.id} className={`break-words ${getLogColor(log.type)}`}>
            <span className="opacity-40 mr-3 text-xs">[{log.age}岁]</span>
            <span>{log.text}</span>
          </div>
        ))}
        <div ref={logEndRef} className="h-4" />
      </main>

      {/* Bottom Sticky Action Area */}
      <footer className="flex-none p-4 bg-gradient-to-t from-black via-black to-transparent z-10 sticky bottom-0">
        <button
          onClick={onNextYear}
          className="group w-full h-14 bg-white hover:bg-fuchsia-500 transition-colors duration-200 rounded-lg flex items-center justify-center gap-2"
        >
          <span className="text-black font-black uppercase tracking-[0.2em] text-lg group-hover:scale-105 transition-transform">
            下一年
          </span>
          <RefreshCw className="text-black opacity-0 group-hover:opacity-100 transition-opacity -ml-6 group-hover:ml-0" size={18} />
        </button>
      </footer>
    </div>
  );
};

export default GameInterface;
