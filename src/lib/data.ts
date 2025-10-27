import {
  Zap,
  ShieldCheck,
  TrendingUp,
  Megaphone,
  Search,
  PenTool,
  BarChart2,
  Smile,
  LineChart,
  DollarSign,
  Trophy,
  Users,
  Lightbulb,
  HeartHandshake,
  Target,
  FileText,
  MousePointerClick,
  Eye,
  BarChart,
  Repeat,
  Compass,
  ClipboardList,
  PlayCircle,
  Activity,
  Cog,
  Settings,
} from 'lucide-react';
import type { Translations } from './translations';
import type {
  NavItem,
  Metric,
  CoreValue,
  Service,
  PortfolioItem,
  Testimonial,
  ClientLogo,
  JourneyStep,
  WhyChooseUsItem,
  TeamMember,
} from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Return a default placeholder if not found, to avoid crashing
    return {
      id: 'not-found',
      description: 'Placeholder image',
      imageUrl: 'https://picsum.photos/seed/not-found/600/400',
      imageHint: 'placeholder',
    };
  }
  return image;
};

export const navItems = (t: Translations): NavItem[] => [
  { title: t.navAbout, href: '#about' },
  { title: t.navServices, href: '#services' },
  { title: t.navProcess, href: '#process' },
  { title: t.navPortfolio, href: '#portfolio' },
  { title: t.navTeam, href: '#team' },
  { title: t.navContact, href: '/contact' },
];

export const metrics = (t: Translations): Metric[] => [
  { value: '98%', label: t.metricSatisfaction, icon: Smile },
  { value: '3.2x', label: t.metricROAS, icon: LineChart },
  { value: '$1M+', label: t.metricAdSpend, icon: DollarSign },
  { value: '150+', label: t.metricCampaigns, icon: Trophy },
];

export const coreValues = (t: Translations): CoreValue[] => [
  {
    icon: TrendingUp,
    title: t.valueDrivenTitle,
    description: t.valueDrivenDescription,
    image: findImage('about-results'),
  },
  {
    icon: Lightbulb,
    title: t.valueInnovationTitle,
    description: t.valueInnovationDescription,
    image: findImage('about-innovation'),
  },
  {
    icon: HeartHandshake,
    title: t.valueCollaborationTitle,
    description: t.valueCollaborationDescription,
    image: findImage('about-collaboration'),
  },
];

export const services = (t: Translations): Service[] => [
  {
    id: 'strategy',
    title: t.serviceStrategyTitle,
    longTitle: t.serviceStrategyLongTitle,
    description: t.serviceStrategyDescription,
    points: t.serviceStrategyPoints,
    image: findImage('service-strategy'),
  },
  {
    id: 'social',
    title: t.serviceSocialTitle,
    longTitle: t.serviceSocialLongTitle,
    description: t.serviceSocialDescription,
    points: t.serviceSocialPoints,
    image: findImage('service-social'),
  },
  {
    id: 'content',
    title: t.serviceContentTitle,
    longTitle: t.serviceContentLongTitle,
    description: t.serviceContentDescription,
    points: t.serviceContentPoints,
    image: findImage('service-content'),
  },
  {
    id: 'advertising',
    title: t.serviceAdvertisingTitle,
    longTitle: t.serviceAdvertisingLongTitle,
    description: t.serviceAdvertisingDescription,
    points: t.serviceAdvertisingPoints,
    image: findImage('service-advertising'),
  },
  {
    id: 'research',
    title: t.serviceResearchTitle,
    longTitle: t.serviceResearchLongTitle,
    description: t.serviceResearchDescription,
    points: t.serviceResearchPoints,
    image: findImage('service-research'),
  },
];


export const portfolioItems = (t: Translations): PortfolioItem[] => [
  {
    id: 'p1',
    title: t.portfolio1Title,
    category: t.portfolio1Category,
    image: findImage('portfolio-1'),
  },
  {
    id: 'p2',
    title: t.portfolio2Title,
    category: t.portfolio2Category,
    image: findImage('portfolio-2'),
  },
  {
    id: 'p3',
    title: t.portfolio3Title,
    category: t.portfolio3Category,
    image: findImage('portfolio-3'),
  },
  {
    id: 'p4',
    title: t.portfolio4Title,
    category: t.portfolio4Category,
    image: findImage('portfolio-4'),
  },
];

export const testimonials = (t: Translations): Testimonial[] => [
  {
    quote: t.testimonial1Quote,
    author: 'Dr. Mohammed',
    company: t.testimonial1Company,
    image: findImage('testimonial-1'),
  }
];

export const clientLogos: ClientLogo[] = [
  { name: 'Client 1', logo: findImage('logo-1') },
  { name: 'Client 2', logo: findImage('logo-2') },
  { name: 'Client 3', logo: findImage('logo-3') },
  { name: 'Client 4', logo: findImage('logo-4') },
  { name: 'Client 5', logo: findImage('logo-5') },
];


export const journeySteps = (t: Translations): JourneyStep[] => [
  {
    stage: 1,
    title: t.journey1Title,
    description: t.journey1Description,
    icon: Search,
  },
  {
    stage: 2,
    title: t.journey2Title,
    description: t.journey2Description,
    icon: Compass,
  },
  {
    stage: 3,
    title: t.journey3Title,
    description: t.journey3Description,
    icon: Cog,
  },
  {
    stage: 4,
    title: t.journey4Title,
    description: t.journey4Description,
    icon: Eye,
  },
  {
    stage: 5,
    title: t.journey5Title,
    description: t.journey5Description,
    icon: FileText,
  },
  {
    stage: 6,
    title: t.journey6Title,
    description: t.journey6Description,
    icon: LineChart,
  },
];


export const whyChooseUsItems = (t: Translations): WhyChooseUsItem[] => [
    {
        icon: TrendingUp,
        title: t.why1Title,
        description: t.why1Description,
    },
    {
        icon: PenTool,
        title: t.why2Title,
        description: t.why2Description,
    },
    {
        icon: BarChart2,
        title: t.why3Title,
        description: t.why3Description,
    },
];

export const teamMembers = (t: Translations): TeamMember[] => [
    {
        name: t.teamMember1Name,
        role: t.teamMember1Role,
        bio: t.teamMember1Bio,
        image: findImage('team-1'),
    },
    {
        name: t.teamMember2Name,
        role: t.teamMember2Role,
        bio: t.teamMember2Bio,
        image: findImage('team-2'),
    },
    {
        name: t.teamMember3Name,
        role: t.teamMember3Role,
        bio: t.teamMember3Bio,
        image: findImage('team-3'),
    }
];
