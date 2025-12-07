
export enum Attribute {
  CHARM = 'Charm',
  INTELLECT = 'Intellect',
  STRENGTH = 'Strength',
  WEALTH = 'Wealth'
}

export interface PlayerStats {
  age: number;
  [Attribute.CHARM]: number;
  [Attribute.INTELLECT]: number;
  [Attribute.STRENGTH]: number;
  [Attribute.WEALTH]: number;
}

export interface LogEntry {
  id: string;
  age: number;
  text: string;
  type: 'normal' | 'gain' | 'loss' | 'death' | 'event' | 'special';
}

export interface GameEvent {
  id: string;
  condition: (stats: PlayerStats) => boolean;
  text: (stats: PlayerStats) => string;
  effect: (stats: PlayerStats) => Partial<PlayerStats>;
  logType?: LogEntry['type']; // Optional custom log type for rare events
}

export enum GamePhase {
  CREATION = 'CREATION',
  PLAYING = 'PLAYING',
  ENDED = 'ENDED'
}
