import type { NeedKey, Needs, SkillKey, Skills } from './types';

export const MIN_NEED_VALUE = 0;
export const MAX_NEED_VALUE = 100;

export function clampNeedValue(value: number, fallback: number = MIN_NEED_VALUE): number {
  if (!Number.isFinite(value)) {
    return fallback;
  }
  const rounded = Math.round(value);
  return Math.min(MAX_NEED_VALUE, Math.max(MIN_NEED_VALUE, rounded));
}

export function normalizeNeeds(needs: Needs): Needs {
  return {
    energy: clampNeedValue(needs.energy),
    hunger: clampNeedValue(needs.hunger),
    happiness: clampNeedValue(needs.happiness),
    social: clampNeedValue(needs.social),
  };
}

export function applyNeedEffects(currentNeeds: Needs, effects: Partial<Needs>): Needs {
  const keys: NeedKey[] = ['energy', 'hunger', 'happiness', 'social'];
  const updated: Needs = { ...currentNeeds };

  for (const key of keys) {
    const delta = effects[key];
    if (typeof delta === 'number' && Number.isFinite(delta)) {
      updated[key] = clampNeedValue(currentNeeds[key] + delta, currentNeeds[key]);
    } else {
      updated[key] = clampNeedValue(currentNeeds[key]);
    }
  }

  return updated;
}

export function applySkillEffects(currentSkills: Skills, effects?: Partial<Skills>): Skills {
  if (!effects) {
    return { ...currentSkills };
  }

  const keys: SkillKey[] = ['programming', 'creativity', 'communication', 'fitness'];
  const updated: Skills = { ...currentSkills };

  for (const key of keys) {
    const delta = effects[key];
    if (typeof delta === 'number' && Number.isFinite(delta)) {
      updated[key] = Math.max(0, Math.round(currentSkills[key] + delta));
    }
  }

  return updated;
}

export function getNeedStatus(value: number): 'Critical' | 'Low' | 'Moderate' | 'Good' {
  const safe = clampNeedValue(value);
  if (safe <= 20) return 'Critical';
  if (safe <= 45) return 'Low';
  if (safe <= 75) return 'Moderate';
  return 'Good';
}