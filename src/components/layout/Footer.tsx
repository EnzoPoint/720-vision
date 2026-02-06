'use client';

import React from 'react';
import Logo from '@/components/common/Logo';
import styles from '@/styles/components/layout/Footer.module.scss';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    window.location.href = 'mailto:contact@720vision.com'; // ← TON EMAIL ICI
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.brand}>
          <Logo size="small" />
          <p className={styles.description}>
            On a commencé avec LaVision, notre média rap. Aujourd'hui on accompagne 
            les artistes avec nos expertises : clips, promo, events, DA, réseau.
          </p>
        </div>
        
        <div className={styles.section}>
          <h3>Navigation</h3>
          <ul className={styles.links}>
            <li><a onClick={() => scrollToSection('home')}>Accueil</a></li>
            <li><a onClick={() => scrollToSection('about')}>Qui on est</a></li>
            <li><a onClick={() => scrollToSection('poles')}>Les Pôles</a></li>
            <li><a onClick={() => scrollToSection('lavision')}>LaVision</a></li>
          </ul>
        </div>
        
        <div className={styles.section}>
          <h3>Services</h3>
          <ul className={styles.links}>
            <li><a onClick={() => scrollToSection('services')}>720 Event</a></li>
            <li><a onClick={() => scrollToSection('services')}>720 Publish</a></li>
            <li><a onClick={() => scrollToSection('services')}>720 Design</a></li>
            <li><a onClick={handleContactClick}>Contact</a></li>
          </ul>
        </div>
        
        <div className={styles.section}>
          <h3>Légal</h3>
          <ul className={styles.links}>
            <li><a href="#mentions">Mentions légales</a></li>
            <li><a href="#privacy">Confidentialité</a></li>
            <li><a href="#cgv">CGV</a></li>
          </ul>
        </div>
      </div>
      
      <div className={styles.bottom}>
        <p>© 2026 720 VISION. On construit avec les artistes.</p>
      </div>
    </footer>
  );
}