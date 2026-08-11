'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import styles from './MultiSelectField.module.css';

interface MultiSelectFieldProps<T extends string> {
  label: string;
  options: readonly T[];
  selected: T[];
  onChange: (selected: T[]) => void;
  otherOption?: T;
  otherValue?: string;
  onOtherChange?: (value: string) => void;
  placeholder?: string;
}

export function MultiSelectField<T extends string>({
  label,
  options,
  selected,
  onChange,
  otherOption,
  otherValue = '',
  onOtherChange,
  placeholder = 'Select channels',
}: MultiSelectFieldProps<T>) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = useCallback(
    (option: T) => {
      if (selected.includes(option)) {
        onChange(selected.filter((o) => o !== option));
      } else {
        onChange([...selected, option]);
      }
    },
    [selected, onChange],
  );

  const showOther = otherOption !== undefined && selected.includes(otherOption);
  const summary = selected.length === 0 ? placeholder : selected.join(', ');

  return (
    <div className={styles.field} ref={containerRef}>
      <label className={styles.label} id={id}>
        {label}
      </label>

      <div className={styles.dropdownWrap}>
        <button
          type="button"
          className={styles.trigger}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={id}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={styles.summary}
            data-placeholder={selected.length === 0}
          >
            {summary}
          </span>
          <span className={styles.chevron} aria-hidden="true" data-open={open}>
            ▾
          </span>
        </button>

        {open && (
          <ul className={styles.menu} role="listbox" aria-multiselectable="true">
            {options.map((option) => (
              <li key={option}>
                <label className={styles.option}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={selected.includes(option)}
                    onChange={() => toggleOption(option)}
                  />
                  <span>{option}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showOther && (
        <div className={styles.otherField}>
          <label className={styles.otherLabel} htmlFor={`${id}-other`}>
            Please specify
          </label>
          <input
            id={`${id}-other`}
            type="text"
            className={styles.otherInput}
            value={otherValue}
            onChange={(e) => onOtherChange?.(e.target.value)}
            autoComplete="off"
          />
        </div>
      )}
    </div>
  );
}
