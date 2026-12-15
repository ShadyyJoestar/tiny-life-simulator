import type { GameEvent } from '../domain/types';

export const GAME_EVENTS: GameEvent[] = [
  {
    id: 'friend-voice-call',
    title: 'Unexpected Call from a Friend',
    description: 'An old friend calls just to check in and ask how your week has been going.',
    trigger: {
      allowedPeriods: ['Afternoon', 'Evening'],
    },
    choices: [
      {
        id: 'chat-awhile',
        label: 'Chat for a bit (+Social, +Happiness)',
        resultText: 'You had a warm conversation and felt much more connected.',
        needEffects: { social: 15, happiness: 10, energy: -4 },
        skillEffects: { communication: 1 },
      },
      {
        id: 'keep-it-short',
        label: 'Say hi and promise to catch up later (+Social)',
        resultText: 'You kept it brief so you could stay focused on your routine.',
        needEffects: { social: 5 },
      },
    ],
  },
  {
    id: 'bonus-micro-gig',
    title: 'Quick Bug-Fix Request',
    description: 'A past client messages you with an urgent 15-minute UI fix and offers a tip.',
    trigger: {
      afterActivityCategories: ['work', 'study'],
    },
    choices: [
      {
        id: 'accept-gig',
        label: 'Fix it right away (+$20, -6 Energy)',
        resultText: 'You patched the bug cleanly and earned a quick $20 bonus!',
        moneyDelta: 20,
        needEffects: { energy: -6, happiness: 4 },
        skillEffects: { programming: 1 },
      },
      {
        id: 'decline-gig',
        label: 'Pass and protect your rest (+Happiness)',
        resultText: 'You politely declined and kept your peace of mind.',
        needEffects: { happiness: 5 },
      },
    ],
  },
  {
    id: 'sudden-inspiration',
    title: 'Spark of Inspiration',
    description: 'While taking a breather, a clean solution to a problem pops into your head.',
    trigger: {
      afterActivityCategories: ['study', 'leisure', 'health'],
    },
    choices: [
      {
        id: 'jot-it-down',
        label: 'Write notes in your sketchbook (+Creativity, +Happiness)',
        resultText: 'You captured the idea before it faded away.',
        needEffects: { happiness: 10 },
        skillEffects: { creativity: 2 },
      },
      {
        id: 'just-relax',
        label: 'Enjoy the moment quietly (+Energy)',
        resultText: 'You let your mind wander and felt refreshed.',
        needEffects: { energy: 6, happiness: 5 },
      },
    ],
  },
  {
    id: 'neighbor-snacks',
    title: 'Homemade Snacks at the Door',
    description: 'Your neighbor cooked too much food and brought over a warm plate.',
    trigger: {
      allowedPeriods: ['Evening'],
      oneTime: true,
    },
    choices: [
      {
        id: 'accept-thank',
        label: 'Thank them warmly (+Hunger, +Social, +Happiness)',
        resultText: 'Delicious free dinner and a friendly chat at the doorway!',
        needEffects: { hunger: 25, social: 10, happiness: 12 },
      },
    ],
  },
  {
    id: 'rainy-evening',
    title: 'Cozy Rain Outside',
    description: 'A gentle evening rain taps against your apartment window.',
    trigger: {
      allowedPeriods: ['Evening', 'Night'],
    },
    choices: [
      {
        id: 'brew-tea',
        label: 'Make a warm cup of tea (+Happiness, +Energy)',
        resultText: 'The sound of rain and warm tea calmed your nerves.',
        needEffects: { happiness: 10, energy: 6 },
      },
      {
        id: 'stretch-briefly',
        label: 'Do a quick 5-minute stretch (+Fitness)',
        resultText: 'Your shoulders feel noticeably looser.',
        needEffects: { energy: 3 },
        skillEffects: { fitness: 1 },
      },
    ],
  },
];