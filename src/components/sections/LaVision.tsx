'use client';

import React from 'react';
import { socialNetworks } from '@/data/socialNetworks';
import styles from '@/styles/components/sections/LaVision.module.scss';

export default function LaVision() {
  return (
    <section className={styles.lavision} id="lavision">
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.label}>Notre média</div>
          <h2 className={styles.title}>La<br />Vision</h2>
          <p className={styles.tagline}>La Vision la plus claire de ce putain de RAP GAME.</p>
          <div className={styles.divider} />
          <p className={styles.description}>
            Interviews, couverture d&apos;events, contenu exclusif — LaVision c&apos;est notre terrain de jeu depuis le début.
            Le média qui nous a tout appris.
          </p>
        </div>

        <div className={styles.right}>
          <div className={styles.socialHeader}>
            <span className={styles.socialLabel}>Suivez le média</span>
          </div>
          <div className={styles.socialGrid}>
            {socialNetworks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialCard}
                  style={{ '--social-color': social.color } as React.CSSProperties}
                >
                  <div className={styles.socialIcon}>
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <div className={styles.socialInfo}>
                    <span className={styles.socialName}>{social.name}</span>
                    {social.followers && (
                      <span className={styles.followers}>{social.followers} abonnés</span>
                    )}
                  </div>
                  <div className={styles.socialArrow}>↗</div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
