// Types pour les Pôles
export interface Pole {
  id: string;
  name: string;
  color: string;
  description: string;
  services: string[];
  image?: string;
}

// Types pour les Services
export interface Service {
  id: number;
  icon: any;
  title: string;
  description: string;
  featured: boolean;
  color: string;
}

// Types pour les Réseaux Sociaux
export interface SocialNetwork {
  name: string;
  icon: any;
  followers?: string;
  url: string;
  color: string;
}

// Types pour les Props de composants
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  className?: string;
}

export interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}