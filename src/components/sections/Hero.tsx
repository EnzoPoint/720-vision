'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import styles from '@/styles/components/sections/Hero.module.scss';

const TICKER_ITEMS = ['720 EVENT', '720 PUBLISH', '720 DESIGN', 'PARIS', 'RAP GAME'];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero} id="home">
      <div className={styles.orbs} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbCoral}`} />
        <div className={`${styles.orb} ${styles.orbJasmine}`} />
        <div className={`${styles.orb} ${styles.orbGreen}`} />
      </div>

      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <div className={styles.dots} aria-hidden="true">
            <span className={styles.dot} style={{ background: '#F67A7D' }} />
            <span className={styles.dot} style={{ background: '#FBD987' }} />
            <span className={styles.dot} style={{ background: '#C7FEE0' }} />
          </div>
          <span className={styles.eyebrowText}>Agence Créative · Paris</span>
        </div>

        <h1 className={styles.title}>
          <span className={styles.titleGradient}>720</span>
          <span className={styles.titleOutline}>VISION</span>
        </h1>

        <p className={styles.subtitle}>On accompagne les artistes rap de A à Z</p>

        <div className={styles.cta}>
          <Button variant="primary" onClick={() => scrollTo('about')}>
            Découvrir
          </Button>
          <Button variant="secondary" onClick={() => { window.location.href = 'mailto:contact@720vision.com'; }}>
            Nous contacter
          </Button>
        </div>
      </div>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className={styles.tickerItem}>
              {item}
              <span className={styles.tickerSep}>·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
