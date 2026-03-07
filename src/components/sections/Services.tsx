'use client';

import React from 'react';
import { services } from '@/data/services';
import styles from '@/styles/components/sections/Services.module.scss';

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.header}>
        <div className={styles.label}>Ce qu&apos;on fait</div>
        <h2 className={styles.title}>Nos Services</h2>
        <p className={styles.description}>
          De la prod à la promo, on gère tout pour que tu puisses te concentrer sur ta musique
        </p>
      </div>

      <div className={styles.bento}>
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className={`${styles.card} ${service.featured ? styles.featured : ''}`}
              style={{ '--service-color': service.color } as React.CSSProperties}
            >
              <div className={styles.iconWrapper}>
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDesc}>{service.description}</p>
              <div className={styles.glow} aria-hidden="true" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
