import type { LucideIcon } from 'lucide-react';

export interface Pole {
  id: string;
  name: string;
  color: string;
  description: string;
  services: string[];
  image?: string;
}

export interface Service {
  id: number;
  icon: LucideIcon;
  title: string;
  description: string;
  featured: boolean;
  color: string;
}

export interface SocialNetwork {
  name: string;
  icon: LucideIcon;
  followers?: string;
  url: string;
  color: string;
}

export interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}
