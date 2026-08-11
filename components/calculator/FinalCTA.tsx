'use client';

import { useCallback } from 'react';
import { trackEvent } from '@/lib/analytics';
import styles from './FinalCTA.module.css';

const CTA_HREF =
  process.env.NEXT_PUBLIC_WORKFLOW_CTA_URL ?? 'https://gembaconcepts.com/contact';

export function FinalCTA() {
  const handleClick = useCallback(() => {
    trackEvent('workflow_cta_clicked');
  }, []);

  return (
    <section className={styles.wrap}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>
          See where the follow-ups actually start.
        </h2>
        <p className={styles.body}>
          Gemba can map one live order across customer communication,
          production, allocation and dispatch to identify where information
          starts breaking down.
        </p>
        <a
          href={CTA_HREF}
          onClick={handleClick}
          className={styles.cta}
          target="_blank"
          rel="noopener noreferrer"
        >
          Map my current workflow →
        </a>
      </div>
    </section>
  );
}
