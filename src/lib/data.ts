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
  HeartHandshake
} from 'lucide-react';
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

export const navItems: NavItem[] = [
  { title: 'About', href: '#about' },
  { title: 'Services', href: '#services' },
  { title: 'Our Process', href: '#process' },
  { title: 'Portfolio', href: '#portfolio' },
  { title: 'Contact', href: '#contact' },
];

export const metrics: Metric[] = [
  { value: '98%', label: 'Client Satisfaction', icon: Smile },
  { value: '3.2x', label: 'Average ROAS', icon: LineChart },
  { value: '$1M+', label: 'Ad Spend Managed', icon: DollarSign },
  { value: '150+', label: 'Successful Campaigns', icon: Trophy },
];

export const coreValues: CoreValue[] = [
  {
    icon: TrendingUp,
    title: 'Results-Driven',
    description: 'Every strategy is designed to deliver measurable impact and return. Your success is our ultimate metric.',
    image: findImage('about-results'),
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We stay ahead of digital trends and adopt modern technologies to keep your brand at the forefront.',
    image: findImage('about-innovation'),
  },
  {
    icon: HeartHandshake,
    title: 'Collaboration',
    description: 'We work as true partners with our clients. Your goals are our goals, and we succeed together.',
    image: findImage('about-collaboration'),
  },
];

export const services: Service[] = [
  {
    id: 'strategy',
    title: 'Business Plan',
    longTitle: 'Brand Identity & Strategy',
    description: 'We build strong, memorable brand identities and develop comprehensive strategies to guide your market presence.',
    points: ['Logo Design', 'Identity Guidelines', 'Visual Identity', 'Brand Strategy'],
    image: findImage('service-strategy'),
  },
  {
    id: 'social',
    title: 'Social Media Management',
    longTitle: 'Complete Social Media Solutions',
    description: 'From content creation to community engagement, we manage your social media presence to build and nurture your audience.',
    points: ['Content Creation', 'Community Management', 'Social Listening', 'Engagement Strategy'],
    image: findImage('service-social'),
  },
  {
    id: 'content',
    title: 'Creative Content',
    longTitle: 'Engaging Content Creation',
    description: 'Our creative team produces high-quality content that captures attention and tells your brand\'s story effectively.',
    points: ['Video Production', 'Graphic Design', 'Copywriting', 'Photography'],
    image: findImage('service-content'),
  },
  {
    id: 'advertising',
    title: 'Advertising',
    longTitle: 'Advanced Media Buying',
    description: 'We use data-driven approaches to place your ads in front of the right audience, optimizing for performance and ROI.',
    points: ['Ad Design', 'Audience Targeting', 'Performance Tracking', 'Optimization'],
    image: findImage('service-advertising'),
  },
  {
    id: 'research',
    title: 'Market Research',
    longTitle: 'Market Research & Insights',
    description: 'We conduct in-depth market analysis to uncover valuable insights about your competitors, audience, and industry trends.',
    points: ['Competitor Analysis', 'Audience Segmentation', 'Surveys & Interviews', 'Insight Reports'],
    image: findImage('service-research'),
  },
];


export const portfolioItems: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Creative Ad Campaign',
    category: 'Advertising',
    image: findImage('portfolio-1'),
  },
  {
    id: 'p2',
    title: 'Social Media Growth',
    category: 'Social Media',
    image: findImage('portfolio-2'),
  },
  {
    id: 'p3',
    title: 'E-commerce Branding',
    category: 'Brand Strategy',
    image: findImage('portfolio-3'),
  },
  {
    id: 'p4',
    title: 'B2B Content Marketing',
    category: 'Creative Content',
    image: findImage('portfolio-4'),
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "XFUSE's dedication and smart digital strategies helped our small clinic compete with the big players. They are true partners who are committed to seeing you succeed.",
    author: 'Dr. Mohammed',
    company: 'Founder, Denty Clinic',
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


export const journeySteps: JourneyStep[] = [
  {
    stage: 1,
    title: 'Discovery',
    description: 'We dive deep to understand your brand, goals, and target audience.',
  },
  {
    stage: 2,
    title: 'Strategy',
    description: 'We craft a bespoke, data-driven marketing plan tailored to your objectives.',
  },
  {
    stage: 3,
    title: 'Implementation',
    description: 'Our team executes the strategy across carefully selected digital channels.',
  },
  {
    stage: 4,
    title: 'Monitoring',
    description: 'We track performance in real-time, gathering insights for quick adjustments.',
  },
  {
    stage: 5,
    title: 'Reporting',
    description: 'You receive detailed, transparent reports that show exactly how we\'re doing.',
  },
  {
    stage: 6,
    title: 'Optimization',
    description: 'We continuously refine our approach to maximize ROI and drive sustainable growth.',
  },
];


export const whyChooseUsItems: WhyChooseUsItem[] = [
    {
        icon: TrendingUp,
        title: 'Strategy',
        description: 'Our strategies are data-driven and perfectly aligned with your business goals to ensure success.'
    },
    {
        icon: PenTool,
        title: 'Creativity',
        description: 'We craft compelling visual designs and content that make your brand stand out from the competition.'
    },
    {
        icon: BarChart2,
        title: 'ROI Focus',
        description: 'Our primary goal is to deliver a tangible return on your investment through targeted and efficient campaigns.'
    }
]
