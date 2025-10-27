import {
  Zap,
  ShieldCheck,
  TrendingUp,
  Megaphone,
  Search,
  Code,
  BarChart2,
  Smile,
  LineChart,
  DollarSign,
  Trophy,
} from 'lucide-react';
import type {
  NavItem,
  Metric,
  CoreValue,
  Service,
  PortfolioItem,
  Testimonial,
  ClientLogo,
} from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Image with id "${id}" not found.`);
  }
  return image;
};

export const navItems: NavItem[] = [
  { title: 'About', href: '#about' },
  { title: 'Services', href: '#services' },
  { title: 'Portfolio', href: '#portfolio' },
  { title: 'Contact', href: '#contact' },
];

export const metrics: Metric[] = [
  { value: '98%', label: 'Client Satisfaction', icon: Smile },
  { value: '720%', label: 'Average ROAS', icon: LineChart },
  { value: '$12M+', label: 'Ad Spend Managed', icon: DollarSign },
  { value: '300+', label: 'Successful Campaigns', icon: Trophy },
];

export const coreValues: CoreValue[] = [
  {
    icon: Zap,
    title: 'Innovation',
    description: 'We constantly push boundaries, leveraging the latest tech to create groundbreaking marketing solutions that drive results.',
    image: findImage('about-innovation'),
  },
  {
    icon: ShieldCheck,
    title: 'Transparency',
    description: 'Our partnerships are built on trust. We provide clear, honest reporting and insights, so you always know how your campaigns are performing.',
    image: findImage('about-transparency'),
  },
  {
    icon: TrendingUp,
    title: 'Results-Driven',
    description: 'Your success is our success. We are relentlessly focused on delivering measurable outcomes and maximizing your return on investment.',
    image: findImage('about-results'),
  },
];

export const services: Service[] = [
  {
    icon: Megaphone,
    title: 'Paid Social & SEM',
    shortDescription: 'Targeted ad campaigns that convert.',
    longDescription:
      'We design and manage high-performance ad campaigns across all major social media platforms and search engines. By combining data-driven targeting with compelling creative, we capture your audience\'s attention and drive them to action, maximizing your ROAS.',
  },
  {
    icon: Search,
    title: 'SEO Strategy',
    shortDescription: 'Climb the rankings and own your keywords.',
    longDescription:
      'Our comprehensive SEO strategies improve your organic visibility and drive qualified traffic. We cover everything from technical SEO and on-page optimization to content strategy and link building, ensuring you dominate search results for your most important keywords.',
  },
  {
    icon: Code,
    title: 'Web & App Development',
    shortDescription: 'Blazing-fast, beautiful digital experiences.',
    longDescription:
      'We build high-performance websites and applications focused on user experience and conversion. Our development team uses modern, scalable technologies to create digital platforms that are not only beautiful but also robust and lightning-fast.',
  },
  {
    icon: BarChart2,
    title: 'Analytics & Insights',
    shortDescription: 'Unlock the power of your data.',
    longDescription:
      'Turn data into your most valuable asset. We implement advanced analytics solutions, including GenAI-powered analysis, to uncover deep insights into your audience and campaign performance. We provide you with the actionable intelligence you need to make smarter marketing decisions.',
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Project Alpha',
    category: 'E-commerce SEO',
    image: findImage('portfolio-1'),
  },
  {
    id: 'p2',
    title: 'Project Beta',
    category: 'SaaS Mobile App',
    image: findImage('portfolio-2'),
  },
  {
    id: 'p3',
    title: 'Project Gamma',
    category: 'B2B Lead Generation',
    image: findImage('portfolio-3'),
  },
  {
    id: 'p4',
    title: 'Project Delta',
    category: 'Brand Website Redesign',
    image: findImage('portfolio-4'),
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "XFuse Digital transformed our online presence. Their data-driven approach to SEO and paid ads resulted in a 400% increase in qualified leads within six months. They're true partners in growth.",
    author: 'Sarah Johnson',
    company: 'CEO, Innovate Inc.',
    image: findImage('testimonial-1'),
  },
  {
    quote:
      "The team at XFuse is exceptional. Their strategic insights and flawless execution of our new website and app have been a game-changer for our user engagement and retention.",
    author: 'Michael Chen',
    company: 'Founder, TechWiz',
    image: findImage('testimonial-2'),
  },
  {
    quote:
      "Working with XFuse Digital feels like having an in-house team of experts. Their transparency and detailed reporting give us complete confidence in our marketing spend.",
    author: 'Emily Rodriguez',
    company: 'CMO, MarketMover',
    image: findImage('testimonial-3'),
  },
];

export const clientLogos: ClientLogo[] = [
  { name: 'Client 1', logo: findImage('logo-1') },
  { name: 'Client 2', logo: findImage('logo-2') },
  { name: 'Client 3', logo: findImage('logo-3') },
  { name: 'Client 4', logo: findImage('logo-4') },
  { name: 'Client 5', logo: findImage('logo-5') },
];
