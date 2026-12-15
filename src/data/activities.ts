import type { ActivityDefinition } from '../domain/types';

export const ACTIVITIES: ActivityDefinition[] = [
  {
    id: 'eat-simple-meal',
    name: 'Eat Simple Meal',
    description: 'Cook and eat a warm homemade meal to restore hunger.',
    category: 'food',
    durationMinutes: 30,
    moneyCost: 10,
    needEffects: {
      hunger: 35,
      happiness: 4,
    },
  },
  {
    id: 'work-freelance',
    name: 'Work Shift',
    description: 'Take on remote coding & admin tasks to earn cash.',
    category: 'work',
    durationMinutes: 180,
    moneyCost: 0,
    moneyGain: 45,
    needEffects: {
      energy: -25,
      hunger: -15,
      happiness: -5,
    },
    skillEffects: {
      programming: 2,
      communication: 1,
    },
    requirements: {
      minEnergy: 25,
      minHunger: 15,
    },
  },
  {
    id: 'study-coding',
    name: 'Study & Practice',
    description: 'Deep-focus session building projects and sharpening skills.',
    category: 'study',
    durationMinutes: 120,
    moneyCost: 0,
    needEffects: {
      energy: -20,
      hunger: -10,
    },
    skillEffects: {
      programming: 4,
      creativity: 2,
    },
    requirements: {
      minEnergy: 20,
      minHunger: 10,
    },
  },
  {
    id: 'play-games',
    name: 'Play Video Games',
    description: 'Unwind with a fast-paced action game to boost your mood.',
    category: 'leisure',
    durationMinutes: 60,
    moneyCost: 0,
    needEffects: {
      happiness: 20,
      energy: -8,
      hunger: -5,
    },
    requirements: {
      minEnergy: 10,
    },
  },
  {
    id: 'exercise-workout',
    name: 'Home Workout',
    description: 'Do bodyweight exercises to build stamina and fitness.',
    category: 'health',
    durationMinutes: 60,
    moneyCost: 0,
    needEffects: {
      energy: -20,
      hunger: -15,
      happiness: 8,
    },
    skillEffects: {
      fitness: 4,
    },
    requirements: {
      minEnergy: 20,
      minHunger: 15,
    },
  },
  {
    id: 'socialize-hangout',
    name: 'Hang Out & Chat',
    description: 'Grab a drink with friends and catch up on life.',
    category: 'social',
    durationMinutes: 60,
    moneyCost: 5,
    needEffects: {
      social: 25,
      happiness: 12,
      energy: -10,
      hunger: -5,
    },
    skillEffects: {
      communication: 2,
    },
    requirements: {
      minEnergy: 10,
      allowedPeriods: ['Morning', 'Afternoon', 'Evening'],
    },
  },
  {
    id: 'read-book',
    name: 'Read a Book',
    description: 'Read a design or fiction book quietly at your desk.',
    category: 'study',
    durationMinutes: 60,
    moneyCost: 0,
    needEffects: {
      happiness: 8,
      energy: -5,
    },
    skillEffects: {
      creativity: 3,
      communication: 2,
    },
    requirements: {
      minEnergy: 5,
    },
  },
  {
    id: 'sleep-night',
    name: 'Sleep Until Morning',
    description: 'End the current day, review your daily summary, and recover energy.',
    category: 'rest',
    durationMinutes: 480,
    moneyCost: 0,
    needEffects: {
      energy: 75,
    },
    isSleep: true,
    requirements: {
      allowedPeriods: ['Evening', 'Night'],
    },
  },
];