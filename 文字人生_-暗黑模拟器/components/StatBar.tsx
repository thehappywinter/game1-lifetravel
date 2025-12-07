import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatBarProps {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  showBar?: boolean;
}

const StatBar: React.FC<StatBarProps> = ({ label, value, icon: Icon, color, showBar = true }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-gray-400">
        <div className="flex items-center gap-2">
          <Icon size={14} className={color} />
          <span>{label}</span>
        </div>
        <span className="font-mono text-white">{value}</span>
      </div>
      {showBar && (
        <div className="h-1.5 w-full bg-gray-900 rounded-full overflow-hidden border border-gray-800">
          <div
            className={`h-full ${color.replace('text-', 'bg-')} transition-all duration-500 ease-out`}
            style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          />
        </div>
      )}
    </div>
  );
};

export default StatBar;