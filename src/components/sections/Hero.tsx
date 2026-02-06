'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from '@/styles/components/sections/Hero.module.scss';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    window.location.href = 'mailto:contact@720vision.com';
  };

  return (
    <section className={styles.hero} id="home">
      <div className={styles.bgGradient} />
      
      <div className={styles.content}>
        <div className={styles.logoCircles}>
          <div className={styles.logoCircle} style={{ background: '#F67A7D' }} />
          <div className={styles.logoCircle} style={{ background: '#FBD987' }} />
          <div className={styles.logoCircle} style={{ background: '#C7FEE0' }} />
        </div>
        
        <h1 className={styles.title}>720 VISION</h1>
        <p className={styles.subtitle}>ON ACCOMPAGNE LES ARTISTES RAP DE A À Z</p>
        
        <div className={styles.cta}>
          <Button variant="primary" onClick={() => scrollToSection('about')}>
            Découvrir
          </Button>
          <Button variant="secondary" onClick={handleContactClick}>
            Nous contacter
          </Button>
        </div>
      </div>
      
      <div className={styles.scrollIndicator} onClick={() => scrollToSection('about')}>
        <span>Scroll</span>
        <ChevronDown size={24} />
      </div>
    </section>
  );
}