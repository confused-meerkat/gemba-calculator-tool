import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.copy}>
          © {new Date().getFullYear()} Gemba Concepts
        </span>
        <span className={styles.note}>
          Estimates are directional and based on the inputs you provide.
        </span>
      </div>
    </footer>
  );
}
