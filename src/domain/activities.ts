import { canFitInCurrentDay, getTimePeriod } from './time';
import type {
  ActivityDefinition,
  ActivityValidationResult,
  GameState,
} from './types';

export function validateActivity(
  state: GameState,
  activity: ActivityDefinition
): ActivityValidationResult {
  if (state.activeEvent) {
    return {
      valid: false,
      reason: 'Resolve the current event first.',
    };
  }

  if (state.pendingDailySummary) {
    return {
      valid: false,
      reason: 'Review your daily summary first.',
    };
  }

  const currentPeriod = getTimePeriod(state.minutes);
  const allowedPeriods = activity.requirements?.allowedPeriods;
  if (allowedPeriods && allowedPeriods.length > 0 && !allowedPeriods.includes(currentPeriod)) {
    return {
      valid: false,
      reason: `Only available in: ${allowedPeriods.join(', ')}`,
    };
  }

  if (!activity.isSleep && !canFitInCurrentDay(state.minutes, activity.durationMinutes)) {
    return {
      valid: false,
      reason: 'Not enough time left today (Sleep unlocks in Milestone 4).',
    };
  }

  if (activity.moneyCost > 0 && state.money < activity.moneyCost) {
    return {
      valid: false,
      reason: `Not enough money (need $${activity.moneyCost}).`,
    };
  }

  const minEnergy = activity.requirements?.minEnergy;
  if (typeof minEnergy === 'number' && state.needs.energy < minEnergy) {
    return {
      valid: false,
      reason: `Too tired (need at least ${minEnergy} Energy).`,
    };
  }

  const minHunger = activity.requirements?.minHunger;
  if (typeof minHunger === 'number' && state.needs.hunger < minHunger) {
    return {
      valid: false,
      reason: `Too hungry (need at least ${minHunger} Hunger).`,
    };
  }

  return { valid: true };
}