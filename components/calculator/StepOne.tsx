'use client';

import { NumberField } from './NumberField';
import { MultiSelectField } from './MultiSelectField';
import {
  CHANNEL_OPTIONS,
  type CalculatorInputs,
  type ChannelOption,
} from '@/lib/calculator/types';
import styles from './Step.module.css';

interface StepOneProps {
  values: CalculatorInputs;
  onChange: (field: keyof CalculatorInputs, value: number) => void;
  onChannelsChange: (selected: ChannelOption[]) => void;
  onChannelsOtherChange: (value: string) => void;
  onContinue: () => void;
  canContinue: boolean;
}

export function StepOne({
  values,
  onChange,
  onChannelsChange,
  onChannelsOtherChange,
  onContinue,
  canContinue,
}: StepOneProps) {
  return (
    <div className={styles.step}>
      <h2 className={styles.heading}>First, how are orders coming in?</h2>

      <div className={styles.fields}>
        <NumberField
          label="Active customers or accounts"
          value={values.activeCustomers}
          onChange={(v) => onChange('activeCustomers', v)}
          autoFocus
        />

        <NumberField
          label="Boxes handled per day"
          value={values.ordersPerMonth}
          onChange={(v) => onChange('ordersPerMonth', v)}
          step={10}
        />

        <MultiSelectField
          label="Channels used to receive or manage orders"
          options={CHANNEL_OPTIONS}
          selected={values.channelsSelected}
          onChange={onChannelsChange}
          otherOption="Other"
          otherValue={values.channelsOtherText}
          onOtherChange={onChannelsOtherChange}
        />

        <NumberField
          label="People involved in customer or order updates"
          value={values.peopleInvolved}
          onChange={(v) => onChange('peopleInvolved', v)}
        />

        <NumberField
          label="Times the same order information is entered into different systems"
          helper="Per order, approximately"
          value={values.duplicateEntries}
          onChange={(v) => onChange('duplicateEntries', v)}
          onEnter={canContinue ? onContinue : undefined}
        />
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={onContinue}
          disabled={!canContinue}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
