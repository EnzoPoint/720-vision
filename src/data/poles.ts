import { Pole } from '@/types';

export const poles: Pole[] = [
  {
    id: 'event',
    name: '720 EVENT',
    color: '#F67A7D',
    description: 'On organise des release parties, showcases et événements pour faire briller les artistes',
    services: [
      'Release parties',
      'Showcases & concerts',
      'Événements rap',
      'Networking'
    ]
  },
  {
    id: 'publish',
    name: '720 PUBLISH',
    color: '#FBD987',
    description: 'Grace a LaVision, nous avons l\'expertise pour la couverture d\'événements et campagnes promo',
    services: [
      'Notre média',
      'Interviews & articles',
      'Campagnes promo',
      'Contenu digital'
    ]
  },
  {
    id: 'design',
    name: '720 DESIGN',
    color: '#C7FEE0',
    description: 'Direction artistique, clips, photo et visuels. On crée l\'identité visuelle des artistes',
    services: [
      'Direction artistique',
      'Clips vidéo',
      'Photographie',
      'Covers & visuels'
    ]
  }
];