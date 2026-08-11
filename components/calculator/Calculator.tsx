'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { calculate } from '@/lib/calculator/calculate';
import { EMPTY_INPUTS } from '@/lib/calculator/types';
import type {
  CalculatorInputs,
  CalculatorResult,
  ChannelOption,
} from '@/lib/calculator/types';
import { initAnalytics, trackEvent } from '@/lib/analytics';
import { ProgressIndicator } from './ProgressIndicator';
import { StepOne } from './StepOne';
import { StepTwo } from './StepTwo';
import { Results } from './Results';
import styles from './Calculator.module.css';

type Stage = 'step1' | 'step2' | 'calculating' | 'results';

export function Calculator() {
  const [stage, setStage] = useState<Stage>('step1');
  const [inputs, setInputs] = useState<CalculatorInputs>(EMPTY_INPUTS);
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const startedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initAnalytics();
  }, []);

  // Fire calculator_started on first interaction with any field
  useEffect(() => {
    if (startedRef.current) return;
    const hasAny = Object.values(inputs).some(
      (value) => typeof value === 'number' && value > 0,
    );
    if (hasAny) {
      startedRef.current = true;
      trackEvent('calculator_started');
    }
  }, [inputs]);

  const updateField = useCallback(
    (field: keyof CalculatorInputs, value: number) => {
      setInputs((current) => ({ ...current, [field]: value }));
    },
    [],
  );

  const updateChannels = useCallback((selected: ChannelOption[]) => {
    setInputs((current) => ({
      ...current,
      channelsSelected: selected,
      channelsUsed: selected.length,
    }));
  }, []);

  const updateChannelsOtherText = useCallback((value: string) => {
    setInputs((current) => ({ ...current, channelsOtherText: value }));
  }, []);

  const scrollToTop = useCallback(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        containerRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  }, []);

  const handleContinue = useCallback(() => {
    trackEvent('step_one_completed');
    setStage('step2');
    scrollToTop();
  }, [scrollToTop]);

  const handleBack = useCallback(() => {
    setStage('step1');
    scrollToTop();
  }, [scrollToTop]);

  const handleCalculate = useCallback(() => {
    setStage('calculating');
    // Brief transition — under 800ms
    window.setTimeout(() => {
      const computed = calculate(inputs);
      setResult(computed);
      setStage('results');
      trackEvent('calculator_completed', {
        score: computed.score,
        classification: computed.classification.label,
        people_days: computed.peopleDays,
        total_hours: computed.totalHours,
      });
      scrollToTop();
    }, 700);
  }, [inputs, scrollToTop]);

  const handleRecalculate = useCallback(() => {
    setInputs(EMPTY_INPUTS);
    setResult(null);
    startedRef.current = false;
    setStage('step1');
    scrollToTop();
  }, [scrollToTop]);

  const step1Valid = useMemo(() => {
    return (
      inputs.activeCustomers > 0 &&
      inputs.ordersPerMonth > 0 &&
      inputs.channelsUsed > 0 &&
      inputs.peopleInvolved > 0
    );
  }, [inputs]);

  const step2Valid = useMemo(() => {
    return (
      inputs.statusUpdatesPerOrder > 0 && inputs.minutesPerUpdate > 0
    );
  }, [inputs]);

  return (
    <div ref={containerRef} className={styles.container} id="calculator-body">
      {stage !== 'results' && stage !== 'calculating' && (
        <ProgressIndicator
          currentStep={stage === 'step1' ? 1 : 2}
          totalSteps={2}
        />
      )}

      <div className={styles.card}>
        {stage === 'step1' && (
          <StepOne
            values={inputs}
            onChange={updateField}
            onChannelsChange={updateChannels}
            onChannelsOtherChange={updateChannelsOtherText}
            onContinue={handleContinue}
            canContinue={step1Valid}
          />
        )}

        {stage === 'step2' && (
          <StepTwo
            values={inputs}
            onChange={updateField}
            onBack={handleBack}
            onCalculate={handleCalculate}
            canCalculate={step2Valid}
          />
        )}

        {stage === 'calculating' && (
          <div className={styles.calculating} role="status" aria-live="polite">
            <div className={styles.spinner} aria-hidden="true" />
            <p className={styles.calculatingText}>
              Calculating your operations leakage…
            </p>
          </div>
        )}

        {stage === 'results' && result && (
          <Results result={result} onRecalculate={handleRecalculate} />
        )}
      </div>
    </div>
  );
}
