import HeroSection from '@/components/sections/hero-section';
import MetricsSection from '@/components/sections/metrics-section';
import AboutSection from '@/components/sections/about-section';
import ServicesSection from '@/components/sections/services-section';
import PortfolioSection from '@/components/sections/portfolio-section';
import AnalyticsSection from '@/components/analytics-section';
import TestimonialsSection from '@/components/sections/testimonials-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <MetricsSection />
      <div className="container mx-auto px-4">
        <div className="space-y-24 py-24 md:space-y-32 md:py-32">
          <AboutSection />
          <ServicesSection />
          <PortfolioSection />
          <AnalyticsSection />
          <TestimonialsSection />
        </div>
      </div>
    </div>
  );
}
