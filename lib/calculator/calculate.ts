import {
  ASSUMPTIONS,
  CLASSIFICATIONS,
  SCORE_BASELINES,
  SCORE_WEIGHTS,
} from './constants';
import type { CalculatorInputs, CalculatorResult, Classified } from './types';

/** Clamp a value between min and max (inclusive). */
const clamp = (value: number, min: number, max: number): number => {
  if (Number.isNaN(value) || !Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
};

/** Safe division that returns 0 when the denominator is 0 or invalid. */
const safeDivide = (numerator: number, denominator: number): number => {
  if (!denominator || denominator <= 0) return 0;
  const result = numerator / denominator;
  return Number.isFinite(result) ? result : 0;
};

/** Coerce any input into a non-negative number. */
const nonNegative = (value: number): number => {
  if (Number.isNaN(value) || !Number.isFinite(value) || value < 0) return 0;
  return value;
};

const round = (value: number): number => Math.round(value);

/**
 * Classify a numeric score (0–100) into one of the four operational bands.
 * The bands themselves are defined in constants.ts and must not be changed
 * without instruction.
 */
export const classifyScore = (score: number): Classified => {
  const clamped = clamp(score, 0, 100);
  const match = CLASSIFICATIONS.find(
    (c) => clamped >= c.rangeStart && clamped <= c.rangeEnd,
  );
  return match ?? CLASSIFICATIONS[0];
};

/**
 * Pure calculation function. Given a set of operational inputs, returns
 * hours breakdown, people-days and the operations leakage score with
 * classification. No side effects.
 */
export const calculate = (rawInputs: CalculatorInputs): CalculatorResult => {
  const inputs: CalculatorInputs = {
    activeCustomers: nonNegative(rawInputs.activeCustomers),
    ordersPerMonth: nonNegative(rawInputs.ordersPerMonth),
    channelsUsed: nonNegative(rawInputs.channelsUsed),
    channelsSelected: rawInputs.channelsSelected,
    channelsOtherText: rawInputs.channelsOtherText,
    peopleInvolved: nonNegative(rawInputs.peopleInvolved),
    duplicateEntries: nonNegative(rawInputs.duplicateEntries),
    statusUpdatesPerOrder: nonNegative(rawInputs.statusUpdatesPerOrder),
    minutesPerUpdate: nonNegative(rawInputs.minutesPerUpdate),
    orderChangesPerMonth: nonNegative(rawInputs.orderChangesPerMonth),
    dispatchFollowUpsPerMonth: nonNegative(rawInputs.dispatchFollowUpsPerMonth),
    delayedDispatchesPerMonth: nonNegative(rawInputs.delayedDispatchesPerMonth),
  };

  // --- Hour calculations ---

  const coordinationMinutes =
    inputs.ordersPerMonth *
    inputs.statusUpdatesPerOrder *
    inputs.minutesPerUpdate;
  const coordinationHours = coordinationMinutes / 60;

  const duplicateMinutes =
    inputs.ordersPerMonth *
    inputs.duplicateEntries *
    ASSUMPTIONS.MINUTES_PER_DUPLICATE_ENTRY;
  const duplicateEntryHours = duplicateMinutes / 60;

  const followUpMinutes =
    inputs.orderChangesPerMonth * ASSUMPTIONS.MINUTES_PER_ORDER_CHANGE +
    inputs.dispatchFollowUpsPerMonth *
      ASSUMPTIONS.MINUTES_PER_DISPATCH_FOLLOWUP;
  const followUpHours = followUpMinutes / 60;

  const totalHours = coordinationHours + duplicateEntryHours + followUpHours;
  const peopleDays = safeDivide(totalHours, ASSUMPTIONS.HOURS_PER_PERSON_DAY);

  // --- Score calculation ---

  // 1. Channel fragmentation
  const channelExcess = Math.max(
    0,
    inputs.channelsUsed - SCORE_BASELINES.channelBaseline,
  );
  const channelScore = clamp(
    channelExcess * SCORE_BASELINES.channelPointsPerExtra,
    0,
    SCORE_WEIGHTS.channelFragmentation,
  );

  // 2. Duplicate entry burden
  const duplicateScore = clamp(
    inputs.duplicateEntries * SCORE_BASELINES.duplicatePointsPerEntry,
    0,
    SCORE_WEIGHTS.duplicateBurden,
  );

  // 3. Coordination intensity per order
  const coordMinutesPerOrder =
    inputs.statusUpdatesPerOrder * inputs.minutesPerUpdate;
  const coordinationScore = clamp(
    coordMinutesPerOrder / SCORE_BASELINES.coordinationMinutesDivisor,
    0,
    SCORE_WEIGHTS.coordinationIntensity,
  );

  // 4. Change and follow-up ratio
  const changeFollowUpRatio = safeDivide(
    inputs.orderChangesPerMonth + inputs.dispatchFollowUpsPerMonth,
    inputs.ordersPerMonth,
  );
  const changeFollowUpScore = clamp(
    changeFollowUpRatio * SCORE_BASELINES.changeFollowUpMultiplier,
    0,
    SCORE_WEIGHTS.changeAndFollowUpRatio,
  );

  // 5. Delayed dispatch ratio
  const delayedRatio = safeDivide(
    inputs.delayedDispatchesPerMonth,
    inputs.ordersPerMonth,
  );
  const delayedScore = clamp(
    delayedRatio * SCORE_BASELINES.delayedRatioMultiplier,
    0,
    SCORE_WEIGHTS.delayedDispatchRatio,
  );

  const rawScore =
    channelScore +
    duplicateScore +
    coordinationScore +
    changeFollowUpScore +
    delayedScore;

  const score = clamp(round(rawScore), 0, 100);
  const classification = classifyScore(score);

  return {
    coordinationHours: round(coordinationHours),
    duplicateEntryHours: round(duplicateEntryHours),
    followUpHours: round(followUpHours),
    totalHours: round(totalHours),
    peopleDays: round(peopleDays),
    score,
    classification,
  };
};
