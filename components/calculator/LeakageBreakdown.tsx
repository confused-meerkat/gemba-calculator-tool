import type { CalculatorResult } from '@/lib/calculator/types';
import styles from './LeakageBreakdown.module.css';

interface LeakageBreakdownProps {
  result: CalculatorResult;
}

interface Block {
  label: string;
  value: number;
  description: string;
}

export function LeakageBreakdown({ result }: LeakageBreakdownProps) {
  const blocks: Block[] = [
    {
      label: 'Customer coordination',
      value: result.coordinationHours,
      description:
        'Time spent communicating and coordinating customer or order status.',
    },
    {
      label: 'Duplicate data entry',
      value: result.duplicateEntryHours,
      description:
        'Time spent entering the same information across different systems.',
    },
    {
      label: 'Order-status follow-ups',
      value: result.followUpHours,
      description:
        'Time spent checking, chasing and communicating order or dispatch status.',
    },
  ];

  return (
    <section className={styles.wrap}>
      <div className={styles.grid}>
        {blocks.map((block) => (
          <div key={block.label} className={styles.block}>
            <p className={styles.blockLabel}>{block.label}</p>
            <p className={styles.blockValue}>
              {block.value.toLocaleString()}
              <span className={styles.unit}> hrs/month</span>
            </p>
            <p className={styles.blockDesc}>{block.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
