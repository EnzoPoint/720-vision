'use client';

import React from 'react';
import Logo from '@/components/common/Logo';
import styles from '@/styles/components/layout/Footer.module.scss';

const NAV_LINKS = [
  { label: 'Accueil', id: 'home' },
  { label: 'Qui on est', id: 'about' },
  { label: 'Les Pôles', id: 'poles' },
  { label: 'LaVision', id: 'lavision' },
  { label: 'Services', id: 'services' },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.topBar} />

      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo size="small" />
          <p className={styles.tagline}>
            On construit avec les artistes.
          </p>
        </div>

        <nav className={styles.nav} aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <button key={link.id} className={styles.navLink} onClick={() => scrollTo(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className={styles.contact}>
          <a href="mailto:contact@720vision.com" className={styles.email}>
            contact@720vision.com
          </a>
          <span className={styles.location}>Paris, France</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2026 720 VISION</span>
        <div className={styles.legal}>
          <a href="#mentions">Mentions légales</a>
          <a href="#privacy">Confidentialité</a>
        </div>
      </div>
    </footer>
  );
}
