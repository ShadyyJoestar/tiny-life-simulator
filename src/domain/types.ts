export type NeedKey = 'energy' | 'hunger' | 'happiness' | 'social';

export type Needs = {
  energy: number;
  hunger: number;
  happiness: number;
  social: number;
};

export type SkillKey = 'programming' | 'creativity' | 'communication' | 'fitness';

export type Skills = {
  programming: number;
  creativity: number;
  communication: number;
  fitness: number;
};

export type TimePeriod = 'Morning' | 'Afternoon' | 'Evening' | 'Night';

export type ActivityCategory =
  | 'rest'
  | 'food'
  | 'work'
  | 'study'
  | 'leisure'
  | 'social'
  | 'health';

export type ActivityRequirements = {
  minEnergy?: number;
  minHunger?: number;
  allowedPeriods?: TimePeriod[];
};

export type ActivityDefinition = {
  id: string;
  name: string;
  description: string;
  category: ActivityCategory;
  durationMinutes: number;
  moneyCost: number;
  moneyGain?: number;
  needEffects: Partial<Needs>;
  skillEffects?: Partial<Skills>;
  requirements?: ActivityRequirements;
  isSleep?: boolean;
};

export type ActivityLogType = 'activity' | 'event' | 'system';

export type ActivityLogEntry = {
  id: string;
  day: number;
  minutes: number;
  type: ActivityLogType;
  title: string;
  summary: string;
  changes: string[];
  moneyEarned?: number;
  moneySpent?: number;
  durationMinutes?: number;
};

export type EventChoice = {
  id: string;
  label: string;
  resultText: string;
  needEffects?: Partial<Needs>;
  skillEffects?: Partial<Skills>;
  moneyDelta?: number;
};

export type EventTriggerCondition = {
  allowedPeriods?: TimePeriod[];
  afterActivityCategories?: ActivityCategory[];
  minDay?: number;
  oneTime?: boolean;
};

export type GameEvent = {
  id: string;
  title: string;
  description: string;
  trigger?: EventTriggerCondition;
  choices: EventChoice[];
};

export type DailySummaryData = {
  day: number;
  activitiesCount: number;
  totalMinutesSpent: number;
  moneyEarned: number;
  moneySpent: number;
  netNeedsChange: Needs;
  eventsOccurred: string[];
  morningNote: string;
};

export type GameState = {
  version: number;
  characterName: string;
  day: number;
  minutes: number;
  money: number;
  needs: Needs;
  skills: Skills;
  dayStartNeeds: Needs;
  triggeredOneTimeEventIds: string[];
  activityLog: ActivityLogEntry[];
  activeEvent: GameEvent | null;
  pendingDailySummary: DailySummaryData | null;
  lastSavedAt: string;
};

export type ActivityValidationResult =
  | { valid: true }
  | { valid: false; reason: string };

export type SimulationFeedback = {
  title: string;
  message: string;
  changes: string[];
};

export type PerformActivityResult =
  | {
      success: true;
      state: GameState;
      feedback: SimulationFeedback;
    }
  | {
      success: false;
      state: GameState;
      reason: string;
    };

export type RandomProvider = () => number;