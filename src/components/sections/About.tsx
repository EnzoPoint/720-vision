'use client';

import React from 'react';
import styles from '@/styles/components/sections/About.module.scss';

const PILLARS = [
  { label: 'LaVision → Le média', color: '#F67A7D' },
  { label: '720 Vision → L\'accompagnement', color: '#FBD987' },
  { label: 'Une vraie expertise terrain', color: '#C7FEE0' },
];

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.label}>Qui on est</div>
          <h2 className={styles.title}>
            On vient<br />du terrain.
          </h2>
          <div className={styles.text}>
            <p>
              On a commencé avec <strong>LaVision</strong>, notre média rap qu&apos;on fait tourner en indépendant.
              Interviews, couverture d&apos;events, contenu exclusif — on a appris sur le terrain et développé
              un vrai réseau dans le game.
            </p>
            <p>
              Avec le temps, on s&apos;est rendu compte qu&apos;on avait les compétences pour aller plus loin.
              Chacun dans l&apos;équipe a son expertise : prod de clips, DA, promo, networking, conseil juridique.
            </p>
            <p>
              <strong>720 VISION</strong>, c&apos;est ça. Une agence construite par des passionnés qui connaissent
              le milieu de l&apos;intérieur. On veut donner aux artistes les outils et les connexions pour vraiment percer.
            </p>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.bigNumber} aria-hidden="true">720</div>
          <div className={styles.pillars}>
            {PILLARS.map((p, i) => (
              <div key={i} className={styles.pillar} style={{ '--pillar-color': p.color } as React.CSSProperties}>
                <span className={styles.pillarDot} style={{ background: p.color }} />
                <span className={styles.pillarText}>{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
