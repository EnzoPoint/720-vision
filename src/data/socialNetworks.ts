import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import { SocialNetwork } from '@/types';

export const socialNetworks: SocialNetwork[] = [
  {
    name: 'Instagram',
    icon: Instagram,
    followers: '2.2K',
    url: 'https://instagram.com/medialavision',
    color: '#E4405F'
  },
  {
    name: 'Twitter',
    icon: Twitter,
    followers: '6.3K',
    url: 'https://twitter.com/medialavision',
    color: '#1DA1F2'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://linkedin.com/company/medialavision',
    color: '#0A66C2'
  },
  {
    name: 'YouTube',
    icon: Youtube,
    url: 'https://youtube.com/@medialavision',
    color: '#FF0000'
  }
];