import type { TimePeriod } from './types';

export const MINUTES_PER_HOUR = 60;
export const MINUTES_PER_DAY = 24 * MINUTES_PER_HOUR; // 1440

export function getTimePeriod(totalMinutes: number): TimePeriod {
  const safeMinutes = Number.isFinite(totalMinutes) ? Math.max(0, Math.floor(totalMinutes)) : 0;
  const normalizedMinutes = safeMinutes % MINUTES_PER_DAY;
  const hour = Math.floor(normalizedMinutes / MINUTES_PER_HOUR);

  if (hour >= 5 && hour < 12) return 'Morning';
  if (hour >= 12 && hour < 17) return 'Afternoon';
  if (hour >= 17 && hour < 21) return 'Evening';
  return 'Night';
}

export function formatClock(totalMinutes: number): string {
  const safeMinutes = Number.isFinite(totalMinutes) ? Math.max(0, Math.floor(totalMinutes)) : 0;
  const normalizedMinutes = safeMinutes % MINUTES_PER_DAY;
  const hours = Math.floor(normalizedMinutes / MINUTES_PER_HOUR);
  const mins = normalizedMinutes % MINUTES_PER_HOUR;

  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function formatDuration(durationMinutes: number): string {
  const safeMinutes = Number.isFinite(durationMinutes) ? Math.max(0, Math.floor(durationMinutes)) : 0;
  const hours = Math.floor(safeMinutes / MINUTES_PER_HOUR);
  const mins = safeMinutes % MINUTES_PER_HOUR;

  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function canFitInCurrentDay(currentMinutes: number, durationMinutes: number): boolean {
  if (!Number.isFinite(currentMinutes) || !Number.isFinite(durationMinutes)) {
    return false;
  }
  return currentMinutes + durationMinutes < MINUTES_PER_DAY;
}

export function advanceMinutes(currentMinutes: number, durationMinutes: number): number {
  const safeCurrent = Number.isFinite(currentMinutes) ? Math.max(0, Math.floor(currentMinutes)) : 0;
  const safeDuration = Number.isFinite(durationMinutes) ? Math.max(0, Math.floor(durationMinutes)) : 0;

  return Math.min(MINUTES_PER_DAY - 1, safeCurrent + safeDuration);
}