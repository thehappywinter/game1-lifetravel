import React, { useState } from 'react';
import { Attribute, PlayerStats } from '../types';
import { INITIAL_POINTS } from '../constants';
import { Brain, DollarSign, Dumbbell, Sparkles } from 'lucide-react';

interface CharacterCreationProps {
  onStart: (initialStats: PlayerStats) => void;
}

const CharacterCreation: React.FC<CharacterCreationProps> = ({ onStart }) => {
  const [stats, setStats] = useState({
    [Attribute.CHARM]: 0,
    [Attribute.INTELLECT]: 0,
    [Attribute.STRENGTH]: 0,
    [Attribute.WEALTH]: 0,
  });

  const totalUsed = Object.values(stats).reduce((a, b) => a + b, 0);
  const remaining = INITIAL_POINTS - totalUsed;

  const handleAdjust = (attr: Attribute, delta: number) => {
    const currentVal = stats[attr];
    if (delta > 0 && remaining <= 0) return;
    if (delta < 0 && currentVal <= 0) return;
    
    setStats(prev => ({
      ...prev,
      [attr]: prev[attr] + delta
    }));
  };

  const isValid = remaining === 0;

  const renderControl = (attr: Attribute, icon: React.ReactNode, label: string) => (
    <div className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-lg border border-gray-800">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-black rounded-md text-gray-300">{icon}</div>
        <span className="text-sm font-bold tracking-wider text-gray-300 uppercase">{label}</span>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => handleAdjust(attr, -1)}
          className="w-8 h-8 flex items-center justify-center rounded bg-gray-800 hover:bg-gray-700 text-red-400 font-bold transition-colors disabled:opacity-30"
          disabled={stats[attr] <= 0}
        >
          -
        </button>
        <span className="w-6 text-center font-mono text-xl text-white">{stats[attr]}</span>
        <button
          onClick={() => handleAdjust(attr, 1)}
          className="w-8 h-8 flex items-center justify-center rounded bg-gray-800 hover:bg-gray-700 text-green-400 font-bold transition-colors disabled:opacity-30"
          disabled={remaining <= 0}
        >
          +
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4 font-sans">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black text-white tracking-tighter">重启人生</h1>
          <p className="text-gray-500 text-sm uppercase tracking-widest">模拟初始化序列</p>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-end px-2">
            <span className="text-gray-400 text-xs uppercase">可用点数</span>
            <span className={`text-4xl font-mono font-bold ${remaining === 0 ? 'text-green-500' : 'text-white'}`}>
              {remaining}
            </span>
          </div>

          <div className="space-y-3">
            {renderControl(Attribute.CHARM, <Sparkles size={18} />, '颜值')}
            {renderControl(Attribute.INTELLECT, <Brain size={18} />, '智力')}
            {renderControl(Attribute.STRENGTH, <Dumbbell size={18} />, '体质')}
            {renderControl(Attribute.WEALTH, <DollarSign size={18} />, '家境')}
          </div>
        </div>

        <button
          onClick={() => onStart({ ...stats, age: 0 })}
          disabled={!isValid}
          className={`w-full py-4 text-sm font-bold uppercase tracking-[0.2em] rounded-lg transition-all duration-300
            ${isValid 
              ? 'bg-white text-black hover:bg-green-400 hover:scale-[1.02]' 
              : 'bg-gray-900 text-gray-600 cursor-not-allowed border border-gray-800'}`}
        >
          开始新人生
        </button>
      </div>
    </div>
  );
};

export default CharacterCreation;