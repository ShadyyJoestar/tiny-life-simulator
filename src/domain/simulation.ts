import { validateActivity } from './activities';
import { DEFAULT_START_MINUTES } from './default-state';
import { pickTriggeredEvent } from './events';
import { applyNeedEffects, applySkillEffects } from './needs';
import { advanceMinutes, formatClock, formatDuration } from './time';
import type {
  ActivityDefinition,
  ActivityLogEntry,
  DailySummaryData,
  EventChoice,
  GameEvent,
  GameState,
  NeedKey,
  PerformActivityResult,
  RandomProvider,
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

const MAX_LOG_ENTRIES = 40;

function formatStatusChanges(
  prevState: GameState,
  nextMoney: number,
  nextNeeds: GameState['needs'],
  nextSkills: GameState['skills'],
  timeTag?: string
): string[] {
  const changes: string[] = [];

  if (timeTag) {
    changes.push(timeTag);
  }

  const netMoneyDelta = nextMoney - prevState.money;
  if (netMoneyDelta !== 0) {
    changes.push(`${netMoneyDelta > 0 ? '+' : '-'}$${Math.abs(netMoneyDelta)} Money`);
  }

  (Object.keys(NEED_LABELS) as NeedKey[]).forEach((key) => {
    const delta = nextNeeds[key] - prevState.needs[key];
    if (delta !== 0) {
      changes.push(`${delta > 0 ? '+' : ''}${delta} ${NEED_LABELS[key]}`);
    }
  });

  (Object.keys(SKILL_LABELS) as SkillKey[]).forEach((key) => {
    const delta = nextSkills[key] - prevState.skills[key];
    if (delta !== 0) {
      changes.push(`+${delta} ${SKILL_LABELS[key]}`);
    }
  });

  return changes;
}

function buildDailySummary(state: GameState, morningNote: string): DailySummaryData {
  const todayEntries = state.activityLog.filter((entry) => entry.day === state.day);
  const activities = todayEntries.filter((entry) => entry.type === 'activity');
  const events = todayEntries.filter((entry) => entry.type === 'event');

  const totalMinutesSpent = activities.reduce(
    (sum, entry) => sum + (entry.durationMinutes ?? 0),
    0
  );
  const moneyEarned = todayEntries.reduce(
    (sum, entry) => sum + (entry.moneyEarned ?? 0),
    0
  );
  const moneySpent = todayEntries.reduce(
    (sum, entry) => sum + (entry.moneySpent ?? 0),
    0
  );

  return {
    day: state.day,
    activitiesCount: activities.length,
    totalMinutesSpent,
    moneyEarned,
    moneySpent,
    netNeedsChange: {
      energy: state.needs.energy - state.dayStartNeeds.energy,
      hunger: state.needs.hunger - state.dayStartNeeds.hunger,
      happiness: state.needs.happiness - state.dayStartNeeds.happiness,
      social: state.needs.social - state.dayStartNeeds.social,
    },
    eventsOccurred: events.map((ev) => ev.title),
    morningNote,
  };
}

function performSleepTransition(state: GameState): PerformActivityResult {
  const endedDay = state.day;
  const nextDay = endedDay + 1;

  // Overnight recovery & mild daily decay
  const wasHungryBeforeBed = state.needs.hunger < 25;
  const overnightEffects = {
    energy: 75,
    hunger: -18,
    social: -6,
    happiness: wasHungryBeforeBed ? -6 : 2,
  };

  const nextNeeds = applyNeedEffects(state.needs, overnightEffects);
  const morningNote = wasHungryBeforeBed
    ? 'You went to bed hungry, which left you slightly sluggish this morning.'
    : 'A full night of rest restored your energy for the new day.';

  const summary = buildDailySummary(state, morningNote);
  const changes = formatStatusChanges(
    state,
    state.money,
    nextNeeds,
    state.skills,
    `Day ${endedDay} → Day ${nextDay} (07:00)`
  );

  const sleepLog: ActivityLogEntry = {
    id: `sleep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    day: nextDay,
    minutes: DEFAULT_START_MINUTES,
    type: 'system',
    title: `Woke Up (Day ${nextDay})`,
    summary: `${state.characterName} slept through the night. ${morningNote}`,
    changes,
  };

  const nextState: GameState = {
    ...state,
    day: nextDay,
    minutes: DEFAULT_START_MINUTES,
    needs: nextNeeds,
    dayStartNeeds: { ...nextNeeds },
    pendingDailySummary: summary,
    activityLog: [sleepLog, ...state.activityLog].slice(0, MAX_LOG_ENTRIES),
  };

  return {
    success: true,
    state: nextState,
    feedback: {
      title: 'Sleep',
      message: `Ended Day ${endedDay} and woke up on Day ${nextDay}.`,
      changes,
    },
  };
}

export function performActivity(
  state: GameState,
  activity: ActivityDefinition,
  availableEvents: GameEvent[] = [],
  random: RandomProvider = Math.random
): PerformActivityResult {
  const validation = validateActivity(state, activity);
  if (!validation.valid) {
    return {
      success: false,
      state,
      reason: validation.reason,
    };
  }

  if (activity.isSleep) {
    return performSleepTransition(state);
  }

  const previousClock = formatClock(state.minutes);
  const nextMinutes = advanceMinutes(state.minutes, activity.durationMinutes);
  const nextClock = formatClock(nextMinutes);

  const moneyGain = activity.moneyGain ?? 0;
  const nextMoney = Math.max(0, state.money - activity.moneyCost + moneyGain);
  const nextNeeds = applyNeedEffects(state.needs, activity.needEffects);
  const nextSkills = applySkillEffects(state.skills, activity.skillEffects);

  const changes = formatStatusChanges(
    state,
    nextMoney,
    nextNeeds,
    nextSkills,
    `${previousClock} → ${nextClock} (+${formatDuration(activity.durationMinutes)})`
  );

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
    moneyEarned: moneyGain,
    moneySpent: activity.moneyCost,
    durationMinutes: activity.durationMinutes,
  };

  const intermediateState: GameState = {
    ...state,
    minutes: nextMinutes,
    money: nextMoney,
    needs: nextNeeds,
    skills: nextSkills,
    activityLog: [logEntry, ...state.activityLog].slice(0, MAX_LOG_ENTRIES),
  };

  const triggeredEvent = pickTriggeredEvent(
    intermediateState,
    availableEvents,
    activity.category,
    random
  );

  const nextTriggeredIds =
    triggeredEvent && triggeredEvent.trigger?.oneTime
      ? [...intermediateState.triggeredOneTimeEventIds, triggeredEvent.id]
      : intermediateState.triggeredOneTimeEventIds;

  const finalState: GameState = {
    ...intermediateState,
    activeEvent: triggeredEvent,
    triggeredOneTimeEventIds: nextTriggeredIds,
  };

  return {
    success: true,
    state: finalState,
    feedback: {
      title: activity.name,
      message: summary,
      changes,
    },
  };
}

export function resolveActiveEvent(
  state: GameState,
  choice: EventChoice
): { state: GameState; feedback: { title: string; message: string; changes: string[] } } {
  if (!state.activeEvent) {
    return {
      state,
      feedback: { title: 'Event', message: 'No active event.', changes: [] },
    };
  }

  const eventTitle = state.activeEvent.title;
  const moneyDelta = choice.moneyDelta ?? 0;
  const nextMoney = Math.max(0, state.money + moneyDelta);
  const nextNeeds = applyNeedEffects(state.needs, choice.needEffects ?? {});
  const nextSkills = applySkillEffects(state.skills, choice.skillEffects);

  const changes = formatStatusChanges(state, nextMoney, nextNeeds, nextSkills);

  const eventLog: ActivityLogEntry = {
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    day: state.day,
    minutes: state.minutes,
    type: 'event',
    title: eventTitle,
    summary: choice.resultText,
    changes,
    moneyEarned: moneyDelta > 0 ? moneyDelta : 0,
    moneySpent: moneyDelta < 0 ? Math.abs(moneyDelta) : 0,
  };

  const nextState: GameState = {
    ...state,
    money: nextMoney,
    needs: nextNeeds,
    skills: nextSkills,
    activeEvent: null,
    activityLog: [eventLog, ...state.activityLog].slice(0, MAX_LOG_ENTRIES),
  };

  return {
    state: nextState,
    feedback: {
      title: eventTitle,
      message: choice.resultText,
      changes,
    },
  };
}

export function dismissDailySummary(state: GameState): GameState {
  if (!state.pendingDailySummary) return state;
  return {
    ...state,
    pendingDailySummary: null,
  };
}