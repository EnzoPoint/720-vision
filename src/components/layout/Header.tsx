'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/common/Logo';
import styles from '@/styles/components/layout/Header.module.scss';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const handleContactClick = () => {
    window.location.href = 'mailto:contact@720vision.com'; // ← TON EMAIL ICI
    setMenuOpen(false);
  };

  const navItems = [
    { label: 'Accueil', id: 'home' },
    { label: 'À propos', id: 'about' },
    { label: 'Les Pôles', id: 'poles' },
    { label: 'LaVision', id: 'lavision' },
    { label: 'Services', id: 'services' },
  ];

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <Logo size="small" />

        <nav className={styles.navDesktop}>
          {navItems.map((item) => (
            <div
              key={item.id}
              className={styles.navLink}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </div>
          ))}
          <div className={styles.navLink} onClick={handleContactClick}>
            Contact
          </div>
        </nav>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Mobile Menu */}
      <div
        className={`${styles.mobileMenuOverlay} ${menuOpen ? styles.open : ''}`}
        onClick={() => setMenuOpen(false)}
      />
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        <nav className={styles.mobileNav}>
          {navItems.map((item) => (
            <div
              key={item.id}
              className={styles.mobileNavLink}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </div>
          ))}
          <div className={styles.mobileNavLink} onClick={handleContactClick}>
            Contact
          </div>
        </nav>
      </div>
    </>
  );
}