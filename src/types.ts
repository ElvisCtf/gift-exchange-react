export type GameMode = 'simple' | 'wheel';

export type AppPhase = 'setup' | 'mode-select' | 'simple' | 'wheel';

export interface Assignment {
  giver: string;
  receiver: string;
  /** ISO 8601 timestamp when this assignment was revealed (or assigned in Simple Mode) */
  revealedAt: string | null;
}

export interface DrawSession {
  id: string;
  mode: GameMode;
  participants: string[];
  assignments: Assignment[];
  /** Index into assignments for Prize Wheel Mode */
  currentTurnIndex: number;
  status: 'in_progress' | 'completed';
  /** ISO 8601 timestamp when the draw was created */
  createdAt: string;
  /** ISO 8601 timestamp when the draw was last updated */
  updatedAt: string;
  /** ISO 8601 timestamp when all players finished revealing */
  completedAt: string | null;
}
