import type { GameState, Needs, Skills } from './types';

export const GAME_SAVE_VERSION = 2;
export const DEFAULT_START_MINUTES = 7 * 60; // 07:00
export const DEFAULT_CHARACTER_NAME = 'Alex';
export const DEFAULT_STARTING_MONEY = 50;

export const DEFAULT_NEEDS: Needs = {
  energy: 80,
  hunger: 75,
  happiness: 70,
  social: 65,
};

export const DEFAULT_SKILLS: Skills = {
  programming: 0,
  creativity: 0,
  communication: 0,
  fitness: 0,
};

export function createDefaultGameState(
  characterName: string = DEFAULT_CHARACTER_NAME
): GameState {
  const trimmedName = characterName.trim() || DEFAULT_CHARACTER_NAME;
  const now = new Date().toISOString();

  return {
    version: GAME_SAVE_VERSION,
    characterName: trimmedName,
    day: 1,
    minutes: DEFAULT_START_MINUTES,
    money: DEFAULT_STARTING_MONEY,
    needs: { ...DEFAULT_NEEDS },
    skills: { ...DEFAULT_SKILLS },
    dayStartNeeds: { ...DEFAULT_NEEDS },
    triggeredOneTimeEventIds: [],
    activityLog: [
      {
        id: 'init-1',
        day: 1,
        minutes: DEFAULT_START_MINUTES,
        type: 'system',
        title: 'New Day Begins',
        summary: `${trimmedName} wakes up ready to start a new routine.`,
        changes: [],
      },
    ],
    activeEvent: null,
    pendingDailySummary: null,
    lastSavedAt: now,
  };
}