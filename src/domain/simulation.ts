import { validateActivity } from './activities';
import { applyNeedEffects, applySkillEffects } from './needs';
import { advanceMinutes, formatClock, formatDuration } from './time';
import type {
  ActivityDefinition,
  ActivityLogEntry,
  GameState,
  NeedKey,
  PerformActivityResult,
  SkillKey,
} from './types';

const NEED_LABELS: Record<NeedKey, string> = {
  energy: 'Energy',
  hunger: 'Hunger',
  happiness: 'Happiness',
  social: 'Social',
};

const SKILL_LABELS: Record<SkillKey, string> = {
  programming: 'Programming',
  creativity: 'Creativity',
  communication: 'Communication',
  fitness: 'Fitness',
};

const MAX_LOG_ENTRIES = 25;

export function performActivity(
  state: GameState,
  activity: ActivityDefinition
): PerformActivityResult {
  const validation = validateActivity(state, activity);
  if (!validation.valid) {
    return {
      success: false,
      state,
      reason: validation.reason,
    };
  }

  const previousClock = formatClock(state.minutes);
  const nextMinutes = advanceMinutes(state.minutes, activity.durationMinutes);
  const nextClock = formatClock(nextMinutes);

  const moneyGain = activity.moneyGain ?? 0;
  const nextMoney = Math.max(0, state.money - activity.moneyCost + moneyGain);
  const nextNeeds = applyNeedEffects(state.needs, activity.needEffects);
  const nextSkills = applySkillEffects(state.skills, activity.skillEffects);

  const changes: string[] = [
    `${previousClock} → ${nextClock} (+${formatDuration(activity.durationMinutes)})`,
  ];

  const netMoneyDelta = nextMoney - state.money;
  if (netMoneyDelta !== 0) {
    changes.push(`${netMoneyDelta > 0 ? '+' : '-'}$${Math.abs(netMoneyDelta)} Money`);
  }

  (Object.keys(NEED_LABELS) as NeedKey[]).forEach((key) => {
    const delta = nextNeeds[key] - state.needs[key];
    if (delta !== 0) {
      changes.push(`${delta > 0 ? '+' : ''}${delta} ${NEED_LABELS[key]}`);
    }
  });

  (Object.keys(SKILL_LABELS) as SkillKey[]).forEach((key) => {
    const delta = nextSkills[key] - state.skills[key];
    if (delta !== 0) {
      changes.push(`+${delta} ${SKILL_LABELS[key]}`);
    }
  });

  const summary = `${state.characterName} completed ${activity.name} (${formatDuration(
    activity.durationMinutes
  )}).`;

  const logEntry: ActivityLogEntry = {
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    day: state.day,
    minutes: nextMinutes,
    type: 'activity',
    title: activity.name,
    summary,
    changes,
  };

  const nextState: GameState = {
    ...state,
    minutes: nextMinutes,
    money: nextMoney,
    needs: nextNeeds,
    skills: nextSkills,
    activityLog: [logEntry, ...state.activityLog].slice(0, MAX_LOG_ENTRIES),
  };

  return {
    success: true,
    state: nextState,
    feedback: {
      title: activity.name,
      message: summary,
      changes,
    },
  };
}