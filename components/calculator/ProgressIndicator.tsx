import styles from './ProgressIndicator.module.css';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressIndicator({
  currentStep,
  totalSteps,
}: ProgressIndicatorProps) {
  const pct = (currentStep / totalSteps) * 100;

  return (
    <div className={styles.wrap}>
      <p className={styles.label}>
        Step <span className={styles.current}>{currentStep}</span> of{' '}
        {totalSteps}
      </p>
      <div
        className={styles.bar}
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
      >
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
