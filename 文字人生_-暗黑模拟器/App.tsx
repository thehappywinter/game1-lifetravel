
import React, { useState, useCallback } from 'react';
import CharacterCreation from './components/CharacterCreation';
import GameInterface from './components/GameInterface';
import GameOver from './components/GameOver';
import { PlayerStats, GamePhase, LogEntry, Attribute } from './types';
import { EVENTS, DEFAULT_EVENT, clamp, MAX_STATS } from './constants';

const App: React.FC = () => {
  const [phase, setPhase] = useState<GamePhase>(GamePhase.CREATION);
  
  const [stats, setStats] = useState<PlayerStats>({
    age: 0,
    [Attribute.CHARM]: 0,
    [Attribute.INTELLECT]: 0,
    [Attribute.STRENGTH]: 0,
    [Attribute.WEALTH]: 0,
  });

  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = (text: string, type: LogEntry['type'] = 'normal') => {
    setLogs(prev => [
      ...prev,
      {
        id: Math.random().toString(36).substr(2, 9),
        age: stats.age,
        text,
        type
      }
    ]);
  };

  const handleStartGame = (initialStats: PlayerStats) => {
    setStats(initialStats);
    setLogs([]);
    setPhase(GamePhase.PLAYING);
    addLog("意识载入中... 同步率 100%。模拟开始。", "normal");
    
    // Check for age 0 events immediately
    processEvents(0, initialStats);
  };

  const processEvents = (currentAge: number, currentStats: PlayerStats) => {
    // 1. Filter valid events
    const validEvents = EVENTS.filter(e => e.condition(currentStats));
    
    // 2. Pick one event (or default)
    const event = validEvents.length > 0 
      ? validEvents[Math.floor(Math.random() * validEvents.length)] 
      : DEFAULT_EVENT;

    // 3. Apply Effect
    const effect = event.effect(currentStats);
    const eventText = event.text(currentStats);

    // 4. Update Stats safely
    let newStats = { ...currentStats };
    let hasChanges = false;

    Object.entries(effect).forEach(([key, value]) => {
      if (typeof value === 'number') {
        const attr = key as Attribute;
        newStats[attr] = clamp(newStats[attr] + value);
        hasChanges = true;
      }
    });

    // 5. Update Log (Use event.logType if available, otherwise default to 'event')
    addLog(eventText, event.logType || 'event');
    
    // Log stat changes nicely
    if (hasChanges) {
      const attrMap: Record<string, string> = {
        [Attribute.CHARM]: '颜值',
        [Attribute.INTELLECT]: '智力',
        [Attribute.STRENGTH]: '体质',
        [Attribute.WEALTH]: '家境'
      };

      const changes = Object.entries(effect)
        .map(([k, v]) => `${attrMap[k] || k} ${typeof v === 'number' && v > 0 ? '+' : ''}${v}`)
        .join(', ');
      
      const totalChange = Object.values(effect).reduce((sum, val) => sum + (typeof val === 'number' ? val : 0), 0);
      addLog(`检测到属性波动: ${changes}`, totalChange >= 0 ? 'gain' : 'loss');
    }

    // 6. Check Death
    if (newStats[Attribute.STRENGTH] <= 0) {
      setStats(newStats); // Update stats one last time to show 0
      setPhase(GamePhase.ENDED);
      addLog("生命信号丢失。连接中断。", "death");
      return;
    }

    // 7. Age Cap death
    if (currentAge > 100) {
      setStats(newStats);
      setPhase(GamePhase.ENDED);
      addLog("硬件老化严重，系统强制关机。", "death");
      return;
    }

    setStats(newStats);
  };

  const handleNextYear = () => {
    const nextAge = stats.age + 1;
    // Optimistically update age
    const agedStats = { ...stats, age: nextAge };
    setStats(agedStats);
    
    processEvents(nextAge, agedStats);
  };

  const handleRestart = () => {
    setPhase(GamePhase.CREATION);
    setStats({
      age: 0,
      [Attribute.CHARM]: 0,
      [Attribute.INTELLECT]: 0,
      [Attribute.STRENGTH]: 0,
      [Attribute.WEALTH]: 0,
    });
    setLogs([]);
  };

  return (
    <div className="bg-black min-h-screen text-gray-200">
      {phase === GamePhase.CREATION && (
        <CharacterCreation onStart={handleStartGame} />
      )}
      {phase === GamePhase.PLAYING && (
        <GameInterface 
          stats={stats} 
          logs={logs} 
          onNextYear={handleNextYear} 
          onRestart={handleRestart}
        />
      )}
      {phase === GamePhase.ENDED && (
        <GameOver 
          stats={stats} 
          logs={logs} 
          onRestart={handleRestart} 
        />
      )}
    </div>
  );
};

export default App;
