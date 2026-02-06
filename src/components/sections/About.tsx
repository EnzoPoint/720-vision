'use client';

import React from 'react';
import styles from '@/styles/components/sections/About.module.scss';

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.header}>
        <div className={styles.label}>Qui on est</div>
        <h2 className={styles.title}>720 VISION</h2>
        <div className={styles.divider} />
      </div>
      
      <div className={styles.content}>
        <div className={styles.text}>
          <p>
            On a commencé avec <strong>LaVision</strong>, notre média rap qu'on fait tourner en indépendant. 
            Interviews, couverture d'events, contenu exclusif — on a appris sur le terrain et développé 
            un vrai réseau dans le game.
          </p>
          <p>
            Avec le temps, on s'est rendu compte qu'on avait les compétences pour aller plus loin. 
            Chacun dans l'équipe a son expertise : prod de clips, DA, promo, networking, conseil juridique. 
            Du coup, on s'est dit : pourquoi pas accompagner des artistes de A à Z ?
          </p>
          <p>
            <strong>720 VISION</strong>, c'est ça. Une agence construite par des passionnés qui connaissent 
            le milieu de l'intérieur. On veut donner aux artistes les outils et les connexions pour vraiment 
            percer, parce qu'on sait à quel point c'est compliqué de se lancer seul.
          </p>
        </div>
        <div className={styles.visual}>
          <div className={styles.visualText}>360°</div>
          <div className={styles.visualOverlay}>
            <p>LaVision → Le média</p>
            <p>720 Vision → L'accompagnement</p>
            <p>Une vraie expertise terrain</p>
          </div>
        </div>
      </div>
    </section>
  );
}