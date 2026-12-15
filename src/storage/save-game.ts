import { GAME_SAVE_VERSION } from '../domain/default-state';
import { normalizeNeeds } from '../domain/needs';
import type { GameState } from '../domain/types';

export const SAVE_STORAGE_KEY = 'tiny_life_simulator_save_v1';

export type LoadSaveResult =
  | { status: 'empty' }
  | { status: 'loaded'; state: GameState }
  | { status: 'corrupted'; reason: string };

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isValidGameState(raw: unknown): raw is GameState {
  if (!raw || typeof raw !== 'object') return false;
  const candidate = raw as Record<string, unknown>;

  if (candidate.version !== GAME_SAVE_VERSION) return false;
  if (typeof candidate.characterName !== 'string' || !candidate.characterName.trim()) return false;
  if (!isFiniteNumber(candidate.day) || candidate.day < 1) return false;
  if (!isFiniteNumber(candidate.minutes) || candidate.minutes < 0 || candidate.minutes >= 1440) {
    return false;
  }
  if (!isFiniteNumber(candidate.money) || candidate.money < 0) return false;

  const needs = candidate.needs as Record<string, unknown> | undefined;
  if (
    !needs ||
    !isFiniteNumber(needs.energy) ||
    !isFiniteNumber(needs.hunger) ||
    !isFiniteNumber(needs.happiness) ||
    !isFiniteNumber(needs.social)
  ) {
    return false;
  }

  const skills = candidate.skills as Record<string, unknown> | undefined;
  if (
    !skills ||
    !isFiniteNumber(skills.programming) ||
    !isFiniteNumber(skills.creativity) ||
    !isFiniteNumber(skills.communication) ||
    !isFiniteNumber(skills.fitness)
  ) {
    return false;
  }

  if (!Array.isArray(candidate.activityLog)) return false;

  return true;
}

export function saveGameToStorage(state: GameState): boolean {
  try {
    const payload: GameState = {
      ...state,
      needs: normalizeNeeds(state.needs),
      lastSavedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadGameFromStorage(): LoadSaveResult {
  try {
    const rawText = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!rawText) {
      return { status: 'empty' };
    }

    const parsed: unknown = JSON.parse(rawText);
    if (!isValidGameState(parsed)) {
      return {
        status: 'corrupted',
        reason: 'Saved data was outdated or corrupted and has been cleared.',
      };
    }

    return {
      status: 'loaded',
      state: {
        ...parsed,
        needs: normalizeNeeds(parsed.needs),
        dayStartNeeds: parsed.dayStartNeeds
          ? normalizeNeeds(parsed.dayStartNeeds)
          : normalizeNeeds(parsed.needs),
        triggeredOneTimeEventIds: Array.isArray(parsed.triggeredOneTimeEventIds)
          ? parsed.triggeredOneTimeEventIds
          : [],
        activeEvent: parsed.activeEvent ?? null,
        pendingDailySummary: parsed.pendingDailySummary ?? null,
      },
    };
  } catch {
    return {
      status: 'corrupted',
      reason: 'Could not read saved progress from LocalStorage.',
    };
  }
}

export function clearSavedGame(): void {
  try {
    window.localStorage.removeItem(SAVE_STORAGE_KEY);
  } catch {
    // Ignore storage errors in restricted browser contexts
  }
}