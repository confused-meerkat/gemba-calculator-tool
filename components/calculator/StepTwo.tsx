'use client';

import { NumberField } from './NumberField';
import type { CalculatorInputs } from '@/lib/calculator/types';
import styles from './Step.module.css';

interface StepTwoProps {
  values: CalculatorInputs;
  onChange: (field: keyof CalculatorInputs, value: number) => void;
  onBack: () => void;
  onCalculate: () => void;
  canCalculate: boolean;
}

export function StepTwo({
  values,
  onChange,
  onBack,
  onCalculate,
  canCalculate,
}: StepTwoProps) {
  return (
    <div className={styles.step}>
      <h2 className={styles.heading}>
        Now, how much coordination happens around them?
      </h2>

      <div className={styles.fields}>
        <NumberField
          label="Status-update calls or messages per day"
          value={values.statusUpdatesPerOrder}
          onChange={(v) => onChange('statusUpdatesPerOrder', v)}
          autoFocus
        />

        <NumberField
          label="Average minutes spent per call (per day)"
          value={values.minutesPerUpdate}
          onChange={(v) => onChange('minutesPerUpdate', v)}
        />

        <NumberField
          label="Order changes or revisions per month"
          value={values.orderChangesPerMonth}
          onChange={(v) => onChange('orderChangesPerMonth', v)}
          step={5}
        />

        <NumberField
          label="Dispatch-status follow-ups per day"
          value={values.dispatchFollowUpsPerMonth}
          onChange={(v) => onChange('dispatchFollowUpsPerMonth', v)}
          step={5}
        />

        <NumberField
          label="Delayed or missed dispatches per month due to communication or information gaps"
          value={values.delayedDispatchesPerMonth}
          onChange={(v) => onChange('delayedDispatchesPerMonth', v)}
          onEnter={canCalculate ? onCalculate : undefined}
        />
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.secondaryBtn} onClick={onBack}>
          ← Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={onCalculate}
          disabled={!canCalculate}
        >
          Calculate my leakage →
        </button>
      </div>
    </div>
  );
}
