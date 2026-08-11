'use client';

import { useCallback } from 'react';
import type { CalculatorResult } from '@/lib/calculator/types';
import { LeakageScore } from './LeakageScore';
import { LeakageBreakdown } from './LeakageBreakdown';
import { WorkflowComparison } from './WorkflowComparison';
import { LeadCapture } from './LeadCapture';
import { FinalCTA } from './FinalCTA';
import styles from './Results.module.css';

interface ResultsProps {
  result: CalculatorResult;
  onRecalculate: () => void;
}

export function Results({ result, onRecalculate }: ResultsProps) {
  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className={styles.results}>
      <LeakageScore result={result} />

      <section className={styles.mainNumber}>
        <h2 className={styles.mainHeading}>
          Your team is spending approximately{' '}
          <span className={styles.emphasis}>
            {result.peopleDays.toLocaleString()} people-days
          </span>{' '}
          every month on coordination.
        </h2>
        <p className={styles.mainSupport}>
          That&apos;s time going into updates, duplicate entry and follow-ups
          instead of moving orders forward.
        </p>
      </section>

      <LeakageBreakdown result={result} />

      <WorkflowComparison />

      <FinalCTA />

      <LeadCapture result={result} />

      <div className={styles.utilityRow}>
        <button
          type="button"
          onClick={onRecalculate}
          className={styles.utilityBtn}
        >
          ↺ Recalculate
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className={styles.utilityBtn}
        >
          Print or save PDF
        </button>
      </div>
    </div>
  );
}
