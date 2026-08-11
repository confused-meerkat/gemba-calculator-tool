import type { CalculatorResult } from '@/lib/calculator/types';
import { CLASSIFICATIONS } from '@/lib/calculator/constants';
import styles from './LeakageScore.module.css';

interface LeakageScoreProps {
  result: CalculatorResult;
}

export function LeakageScore({ result }: LeakageScoreProps) {
  const { score, classification } = result;
  // Position on the 0-100 scale as a percentage
  const position = Math.max(0, Math.min(100, score));

  return (
    <section className={styles.wrap}>
      <p className={styles.label}>Your operations leakage score</p>

      <div className={styles.scoreRow}>
        <span className={styles.score}>{score}</span>
        <span className={styles.max}>/ 100</span>
      </div>

      <p className={styles.classification}>{classification.label}</p>
      <p className={styles.classDesc}>{classification.description}</p>

      <div className={styles.scaleWrap}>
        <div
          className={styles.scale}
          role="img"
          aria-label={`Score ${score} out of 100 — ${classification.label}`}
        >
          {CLASSIFICATIONS.map((c, idx) => (
            <div
              key={c.label}
              className={styles.segment}
              data-active={score >= c.rangeStart && score <= c.rangeEnd}
              style={{
                left: `${c.rangeStart}%`,
                width: `${c.rangeEnd - c.rangeStart + (idx === CLASSIFICATIONS.length - 1 ? 0 : 0)}%`,
              }}
            />
          ))}
          <div
            className={styles.marker}
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <div className={styles.markerLine} />
            <div className={styles.markerNumber}>{score}</div>
          </div>
        </div>

        <div className={styles.legend} aria-hidden="true">
          {CLASSIFICATIONS.map((c) => (
            <span
              key={c.label}
              className={styles.legendItem}
              data-active={classification.label === c.label}
            >
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
