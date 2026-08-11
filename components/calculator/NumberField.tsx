'use client';

import { KeyboardEvent, useCallback, useId, useRef } from 'react';
import styles from './NumberField.module.css';

interface NumberFieldProps {
  label: string;
  helper?: string;
  value: number;
  onChange: (value: number) => void;
  onEnter?: () => void;
  max?: number;
  step?: number;
  placeholder?: string;
  autoFocus?: boolean;
}

export function NumberField({
  label,
  helper,
  value,
  onChange,
  onEnter,
  max = 1_000_000,
  step = 1,
  placeholder = '0',
  autoFocus = false,
}: NumberFieldProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const clampValue = useCallback(
    (raw: number): number => {
      if (Number.isNaN(raw) || !Number.isFinite(raw) || raw < 0) return 0;
      if (raw > max) return max;
      return raw;
    },
    [max],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      if (raw === '') {
        onChange(0);
        return;
      }
      // Only accept numeric characters
      if (!/^\d*\.?\d*$/.test(raw)) return;
      const num = parseFloat(raw);
      onChange(clampValue(num));
    },
    [onChange, clampValue],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && onEnter) {
        e.preventDefault();
        onEnter();
      }
    },
    [onEnter],
  );

  const increment = useCallback(() => {
    onChange(clampValue(value + step));
    inputRef.current?.focus();
  }, [value, step, onChange, clampValue]);

  const decrement = useCallback(() => {
    onChange(clampValue(value - step));
    inputRef.current?.focus();
  }, [value, step, onChange, clampValue]);

  // Show empty string when value is 0 so users see the placeholder,
  // but only if the field has never been touched with a non-zero.
  const displayValue = value === 0 ? '' : String(value);

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {helper && <p className={styles.helper}>{helper}</p>}
      <div className={styles.inputRow}>
        <button
          type="button"
          className={styles.stepBtn}
          onClick={decrement}
          aria-label={`Decrease ${label}`}
          tabIndex={-1}
        >
          −
        </button>
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={displayValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={styles.input}
          autoFocus={autoFocus}
          autoComplete="off"
        />
        <button
          type="button"
          className={styles.stepBtn}
          onClick={increment}
          aria-label={`Increase ${label}`}
          tabIndex={-1}
        >
          +
        </button>
      </div>
    </div>
  );
}
