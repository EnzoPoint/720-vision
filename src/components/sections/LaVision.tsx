'use client';

import React from 'react';
import { socialNetworks } from '@/data/socialNetworks';
import styles from '@/styles/components/sections/LaVision.module.scss';

export default function LaVision() {
  return (
    <section className={styles.lavision} id="lavision">
      <div className={styles.header}>
        <div className={styles.label}>Notre média</div>
        <h2 className={styles.title}>LaVision</h2>
        <div className={styles.divider} />
      </div>
      
      <div className={styles.content}>
        <div className={styles.magazine}>
          <div className={styles.magazineWaves}>
            <div className={styles.wave} style={{ background: '#F67A7D' }} />
            <div className={styles.wave} style={{ background: '#FBD987' }} />
            <div className={styles.wave} style={{ background: '#C7FEE0' }} />
          </div>
          <h3 className={styles.magazineTitle}>LaVision</h3>
          <p className={styles.magazineDescription}>
            La Vision la plus claire de ce putain de RAP GAME !
          </p>
        </div>
        
        <div className={styles.social}>
          <h3 className={styles.socialTitle}>Suivez le média</h3>
          {socialNetworks.map((social, index) => {
            const Icon = social.icon;
            return (
              <div
                key={index}
                className={styles.socialCard}
                style={{ '--social-color': social.color } as React.CSSProperties}
                onClick={() => window.open(social.url, '_blank')}
              >
                <div className={styles.socialIcon}>
                  <Icon size={28} />
                </div>
                <div className={styles.socialInfo}>
                  <h4>{social.name}</h4>
                  <div className={styles.followers}>{social.followers} abonnés</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}