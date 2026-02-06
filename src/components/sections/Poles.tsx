'use client';

import React from 'react';
import { poles } from '@/data/poles';
import styles from '@/styles/components/sections/Poles.module.scss';

export default function Poles() {
  return (
    <section className={styles.poles} id="poles">
      <div className={styles.header}>
        <div className={styles.label}>Notre expertise</div>
        <h2 className={styles.title}>Les 3 Pôles</h2>
        <div className={styles.divider} />
        <p className={styles.description}>
          Trois domaines d'excellence pour répondre à tous vos besoins créatifs et stratégiques
        </p>
      </div>
      
      <div className={styles.grid}>
        {poles.map((pole, index) => (
          <div 
            key={index} 
            className={styles.card}
            style={{ '--pole-color': pole.color } as React.CSSProperties}
          >
            <h3 className={styles.name}>{pole.name}</h3>
            <p className={styles.cardDescription}>{pole.description}</p>
            <ul className={styles.services}>
              {pole.services.map((service, i) => (
                <li key={i}>{service}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}