import type { Classified } from './types';

/**
 * All calibration assumptions live here. Do not scatter them across UI code.
 * These are conservative operational estimates and can be adjusted centrally.
 */
export const ASSUMPTIONS = {
  /** Minutes assumed per duplicate data entry into another system. */
  MINUTES_PER_DUPLICATE_ENTRY: 3,
  /** Minutes assumed per order-change handling cycle. */
  MINUTES_PER_ORDER_CHANGE: 15,
  /** Minutes assumed per dispatch-status follow-up interaction. */
  MINUTES_PER_DISPATCH_FOLLOWUP: 6,
  /** Working hours per person-day, used to convert hours → people-days. */
  HOURS_PER_PERSON_DAY: 12,
} as const;

/**
 * Score weightings — each factor is capped at its maximum contribution.
 * Total maximum = 100.
 */
export const SCORE_WEIGHTS = {
  channelFragmentation: 25,
  duplicateBurden: 20,
  coordinationIntensity: 20,
  changeAndFollowUpRatio: 20,
  delayedDispatchRatio: 15,
} as const;

/**
 * Baseline thresholds used inside the score calculation.
 * Everything above the baseline starts contributing to the score.
 */
export const SCORE_BASELINES = {
  /** A team using 2 or fewer channels is treated as consolidated. */
  channelBaseline: 2,
  /** Each additional channel above baseline adds this many points. */
  channelPointsPerExtra: 6,
  /** Each duplicate entry per order contributes this many points. */
  duplicatePointsPerEntry: 6,
  /** Coordination minutes per order divided by this yields the score contribution. */
  coordinationMinutesDivisor: 2,
  /** Multiplier applied to (changes + followups) / orders ratio. */
  changeFollowUpMultiplier: 15,
  /** Multiplier applied to delayed / orders ratio (as a percentage). */
  delayedRatioMultiplier: 100,
} as const;

export const CLASSIFICATIONS: readonly Classified[] = [
  {
    label: 'Controlled',
    description: 'Customer workflows are largely standardised.',
    rangeStart: 0,
    rangeEnd: 25,
  },
  {
    label: 'Fragmented',
    description: 'Manual coordination is creating avoidable work.',
    rangeStart: 26,
    rangeEnd: 50,
  },
  {
    label: 'Reactive',
    description:
      'Customer-specific processes are consuming significant operational capacity.',
    rangeStart: 51,
    rangeEnd: 75,
  },
  {
    label: 'High-risk',
    description:
      'The organisation is functioning through follow-ups rather than system visibility.',
    rangeStart: 76,
    rangeEnd: 100,
  },
];
