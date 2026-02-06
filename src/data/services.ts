import { Clapperboard, Users, Megaphone, Palette, Handshake, Scale } from 'lucide-react';
import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 1,
    icon: Clapperboard,
    title: 'Clips & Audiovisuel',
    description: 'On a une équipe ciné qui gère : clips, shooting photo, captation live. Du concept à la post-prod.',
    featured: true,
    color: '#F67A7D'
  },
  {
    id: 2,
    icon: Users,
    title: 'Accompagnement Artiste',
    description: 'Un chef de projet dédié qui suit ton projet. On te conseille, on te guide, on te connecte.',
    featured: false,
    color: '#FBD987'
  },
  {
    id: 3,
    icon: Megaphone,
    title: 'Promo & Campagnes',
    description: 'On fait tourner ton projet : campagnes digitales, relations presse, mise en avant sur LaVision.',
    featured: false,
    color: '#C7FEE0'
  },
  {
    id: 4,
    icon: Palette,
    title: 'Direction Artistique',
    description: 'On crée ton identité visuelle : covers, visuels réseaux, univers graphique complet.',
    featured: true,
    color: '#F67A7D'
  },
  {
    id: 5,
    icon: Handshake,
    title: 'Réseau & Featurings',
    description: 'On te met en relation avec d\'autres artistes, producteurs, et acteurs du milieu.',
    featured: false,
    color: '#FBD987'
  },
  {
    id: 6,
    icon: Scale,
    title: 'Conseils Juridiques',
    description: 'Contrats, inscription SACEM, protection de tes droits. On t\'aide à sécuriser ton projet.',
    featured: false,
    color: '#C7FEE0'
  }
];