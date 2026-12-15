import { getTimePeriod } from './time';
import type {
  ActivityCategory,
  GameEvent,
  GameState,
  RandomProvider,
} from './types';

export const DEFAULT_EVENT_CHANCE = 0.28; // 28% chance after non-sleep activity

export function pickTriggeredEvent(
  state: GameState,
  events: GameEvent[],
  lastCategory: ActivityCategory,
  random: RandomProvider = Math.random,
  chance: number = DEFAULT_EVENT_CHANCE
): GameEvent | null {
  if (random() > chance) {
    return null;
  }

  const currentPeriod = getTimePeriod(state.minutes);

  const eligibleEvents = events.filter((event) => {
    const trigger = event.trigger;
    if (!trigger) return true;

    if (trigger.oneTime && state.triggeredOneTimeEventIds.includes(event.id)) {
      return false;
    }

    if (typeof trigger.minDay === 'number' && state.day < trigger.minDay) {
      return false;
    }

    if (
      trigger.allowedPeriods &&
      trigger.allowedPeriods.length > 0 &&
      !trigger.allowedPeriods.includes(currentPeriod)
    ) {
      return false;
    }

    if (
      trigger.afterActivityCategories &&
      trigger.afterActivityCategories.length > 0 &&
      !trigger.afterActivityCategories.includes(lastCategory)
    ) {
      return false;
    }

    return true;
  });

  if (eligibleEvents.length === 0) {
    return null;
  }

  const index = Math.floor(random() * eligibleEvents.length);
  return eligibleEvents[index] ?? null;
}