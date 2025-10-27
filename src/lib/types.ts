import type { LucideIcon } from 'lucide-react';
import type { ImagePlaceholder } from './placeholder-images';

export type NavItem = {
  title: string;
  href: string;
};

export type Metric = {
  value: string;
  label: string;
  icon: LucideIcon;
};

export type CoreValue = {
  icon: LucideIcon;
  title: string;
  description: string;
  image: ImagePlaceholder;
};

export type Service = {
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: LucideIcon;
};

export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  image: ImagePlaceholder;
};

export type Testimonial = {
  quote: string;
  author: string;
  company: string;
  image: ImagePlaceholder;
};

export type ClientLogo = {
  name: string;
  logo: ImagePlaceholder;
};
