import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import { SocialNetwork } from '@/types';

export const socialNetworks: SocialNetwork[] = [
  {
    name: 'Instagram',
    icon: Instagram,
    followers: 'X.XK',
    url: 'https://instagram.com/720vision',
    color: '#E4405F'
  },
  {
    name: 'Twitter',
    icon: Twitter,
    followers: 'X.XK',
    url: 'https://twitter.com/720vision',
    color: '#1DA1F2'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    followers: 'X.XK',
    url: 'https://linkedin.com/company/720vision',
    color: '#0A66C2'
  },
  {
    name: 'YouTube',
    icon: Youtube,
    followers: 'X.X?',
    url: 'https://youtube.com/@720vision',
    color: '#FF0000'
  }
];