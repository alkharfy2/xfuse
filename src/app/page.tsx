import HeroSection from '@/components/sections/hero-section';
import MetricsSection from '@/components/sections/metrics-section';
import AboutSection from '@/components/sections/about-section';
import ServicesSection from '@/components/sections/services-section';
import PortfolioSection from '@/components/sections/portfolio-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import JourneySection from '@/components/sections/journey-section';
import WhyChooseUsSection from '@/components/sections/why-choose-us-section';
import PartnersSection from '@/components/sections/partners-section';
import TeamSection from '@/components/sections/team-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <div className="container mx-auto px-4">
        <div className="space-y-24 py-24 md:space-y-32 md:py-32">
          <ServicesSection />
          <JourneySection />
          <AboutSection />
          <WhyChooseUsSection />
          <PortfolioSection />
          <TeamSection />
          <TestimonialsSection />
          <PartnersSection />
        </div>
      </div>
    </div>
  );
}
