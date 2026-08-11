import styles from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.mark} aria-hidden="true" />
          <span className={styles.name}>Gemba Concepts</span>
        </div>
        <span className={styles.tag}>Operations Diagnostic</span>
      </div>
    </header>
  );
}
