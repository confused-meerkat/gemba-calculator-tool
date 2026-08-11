'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import type { CalculatorResult } from '@/lib/calculator/types';
import { trackEvent } from '@/lib/analytics';
import styles from './LeadCapture.module.css';

interface LeadCaptureProps {
  result: CalculatorResult;
}

type FormState = 'idle' | 'submitting' | 'success' | 'error';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
}

const EMPTY: FormValues = { name: '', email: '', phone: '', company: '' };

export function LeadCapture({ result }: LeadCaptureProps) {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [state, setState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [requestedFired, setRequestedFired] = useState(false);

  // Fire report_requested once the user starts typing
  useEffect(() => {
    if (requestedFired) return;
    if (values.name || values.email || values.phone || values.company) {
      trackEvent('report_requested');
      setRequestedFired(true);
    }
  }, [values, requestedFired]);

  const updateField = useCallback(
    (field: keyof FormValues, value: string) => {
      setValues((current) => ({ ...current, [field]: value }));
      if (state === 'error') setState('idle');
    },
    [state],
  );

  const isValid = (): boolean => {
    if (!values.name.trim()) return false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) return false;
    if (!values.phone.trim()) return false;
    if (!values.company.trim()) return false;
    return true;
  };

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (!isValid()) {
        setState('error');
        setErrorMsg('Please fill in every field with valid details.');
        return;
      }

      setState('submitting');
      setErrorMsg('');

      try {
        const response = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...values,
            result: {
              score: result.score,
              classification: result.classification.label,
              peopleDays: result.peopleDays,
              totalHours: result.totalHours,
              coordinationHours: result.coordinationHours,
              duplicateEntryHours: result.duplicateEntryHours,
              followUpHours: result.followUpHours,
            },
          }),
        });

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        setState('success');
        trackEvent('report_submitted', {
          score: result.score,
          classification: result.classification.label,
        });
      } catch (err) {
        setState('error');
        setErrorMsg(
          err instanceof Error
            ? 'Could not send your report right now. Please try again.'
            : 'Could not send your report right now. Please try again.',
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [values, result],
  );

  if (state === 'success') {
    return (
      <section className={styles.wrap}>
        <div className={styles.successBox}>
          <p className={styles.successLabel}>Report on the way</p>
          <h3 className={styles.successHeading}>
            Your Operations Leakage summary will arrive in your inbox shortly.
          </h3>
          <p className={styles.successBody}>
            A member of the Gemba team may reach out to discuss what the score
            means in your operating context.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.wrap}>
      <h2 className={styles.heading}>Want the detailed breakdown?</h2>
      <p className={styles.support}>
        Get your Operations Leakage summary with the numbers you just
        calculated.
      </p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label htmlFor="lead-name" className={styles.label}>
              Name
            </label>
            <input
              id="lead-name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => updateField('name', e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="lead-company" className={styles.label}>
              Company name
            </label>
            <input
              id="lead-company"
              type="text"
              autoComplete="organization"
              value={values.company}
              onChange={(e) => updateField('company', e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="lead-email" className={styles.label}>
              Work email
            </label>
            <input
              id="lead-email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => updateField('email', e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="lead-phone" className={styles.label}>
              Contact number
            </label>
            <input
              id="lead-phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className={styles.input}
              required
            />
          </div>
        </div>

        {state === 'error' && (
          <p className={styles.errorMsg} role="alert">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          className={styles.submitBtn}
          disabled={state === 'submitting'}
        >
          {state === 'submitting' ? 'Sending…' : 'Send my detailed report'}
        </button>
      </form>
    </section>
  );
}
