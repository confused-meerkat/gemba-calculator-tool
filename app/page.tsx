import { Hero } from '@/components/Hero';
import { Calculator } from '@/components/calculator/Calculator';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className={styles.main}>
        <Hero />
        <section id="calculator" className={styles.calcSection}>
          <Calculator />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
