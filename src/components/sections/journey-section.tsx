"use client";
import React from 'react';
import {
  HelpCircle,
  Eye,
  Magnet,
  Star,
  Heart,
  Users,
  Lightbulb,
  Badge,
} from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const StepIcon = ({ iconName }: { iconName: string }) => {
  const icons: { [key: string]: React.ElementType } = {
    Stranger: HelpCircle,
    Visitor: Lightbulb,
    Lead: Magnet,
    Customer: Users,
    Fan: Heart,
  };
  const Icon = icons[iconName];
  return <Icon className="h-10 w-10 text-cyan-400" />;
};

const JourneySection = () => {
  const { translations, language } = useLanguage();

  const journeyStepsAr = [
    {
      id: 1,
      name: 'شخص غريب',
      icon: 'Stranger',
      sub: '(Stranger)',
    },
    {
      id: 2,
      name: 'زائر',
      icon: 'Visitor',
      sub: '(Visitor)',
    },
    {
      id: 3,
      name: 'عميل محتمل',
      icon: 'Lead',
      sub: '(Lead)',
    },
    {
      id: 4,
      name: 'عميل فعلي',
      icon: 'Customer',
      sub: '(Customer)',
    },
    {
      id: 5,
      name: 'عميل له ولاء',
      icon: 'Fan',
      sub: '(Fan)',
    },
  ];

  const journeyStepsEn = [
    {
      id: 1,
      name: 'Stranger',
      icon: 'Stranger',
    },
    {
      id: 2,
      name: 'Visitor',
      icon: 'Visitor',
    },
    {
      id: 3,
      name: 'Lead',
      icon: 'Lead',
    },
    {
      id: 4,
      name: 'Customer',
      icon: 'Customer',
    },
    {
      id: 5,
      name: 'Fan',
      icon: 'Fan',
    },
  ];

  const steps = language === 'ar' ? journeyStepsAr : journeyStepsEn;
  const isArabic = language === 'ar';

  return (
    <section id="process" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {isArabic ? 'المراحل الخمس لرحلة العميل' : 'The 5 Stages of the Customer Journey'}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
            {isArabic ? 'من زائر إلى سفير لعلامتك التجارية' : 'From a visitor to a brand ambassador'}
          </p>
        </div>

        <div className="relative">
          {/* S-curved path using SVG */}
          <svg
            className="absolute top-1/2 left-0 w-full h-auto -translate-y-1/2 hidden md:block"
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
          >
            <path
              d="M0 50 C 150 50, 150 10, 300 10 C 450 10, 450 90, 600 90 C 750 90, 750 10, 900 10 C 1050 10, 1050 50, 1200 50"
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M0 50 C 150 50, 150 10, 300 10 C 450 10, 450 90, 600 90 C 750 90, 750 10, 900 10 C 1050 10, 1050 50, 1200 50"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="20 20"
              className="path-animate"
            />
          </svg>

          {/* Steps container */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-y-12 md:gap-y-0">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`relative flex flex-col items-center text-center z-10 w-full md:w-1/5
                  ${index % 2 !== 0 ? 'md:self-end' : 'md:self-start'}
                  ${index === 2 ? 'md:self-center' : ''}`}
              >
                <div className="md:hidden border-l-4 border-dashed border-primary/50 h-8 absolute -top-8 left-1/2 -ml-0.5"></div>
                <div className="absolute top-0 right-0 md:hidden font-bold text-3xl text-primary/50">
                  {step.id}
                </div>
                {/* Desktop number positioning */}
                <div className={`hidden md:block absolute font-bold text-5xl text-primary/30
                  ${index % 2 !== 0 ? 'bottom-full mb-4' : 'top-full mt-4'}
                  ${index === 2 ? (isArabic ? 'right-full mr-4' : 'left-full ml-4') : ''}
                  ${index === 0 || index === 1 ? (isArabic ? 'left-full ml-4' : 'right-full mr-4') : ''}
                   ${index === 3 || index === 4 ? (isArabic ? 'right-full mr-4' : 'left-full ml-4') : ''}
                `}>
                  {step.id}
                </div>

                <div className="relative bg-background p-2 rounded-full border-4 border-background">
                  <div className="bg-card p-4 rounded-full border-4 border-primary/50 w-24 h-24 flex items-center justify-center">
                    <StepIcon iconName={step.icon} />
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-bold font-headline">{step.name}</h3>
                {step.sub && <p className="text-sm text-muted-foreground">{step.sub}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
       <style jsx>{`
        .path-animate {
          stroke-dashoffset: 1500;
          animation: draw-path 5s linear forwards;
        }
        @keyframes draw-path {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default JourneySection;
