import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Multi-customer order visibility</p>
        <h1 className={styles.headline}>
          One customer runs on a system.
          <br />
          <span className={styles.emphasis}>
            How much are the others costing you in follow-ups?
          </span>
        </h1>
        <p className={styles.support}>
          Calculate the hidden operational cost of managing every customer
          differently.
        </p>
        <p className={styles.secondary}>
          See how many hours your team spends every month on customer updates,
          order changes, duplicate entry and dispatch follow-ups.
        </p>

        <div className={styles.ctaRow}>
          <a href="#calculator" className={styles.cta}>
            Calculate my operations leakage
          </a>
          <p className={styles.ctaNote}>
            Takes about 2 minutes. No operational data upload required.
          </p>
        </div>
      </div>
    </section>
  );
}
