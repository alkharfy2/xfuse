"use client";
import { journeySteps } from '@/lib/data';
import { useLanguage } from '@/context/language-context';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import React from 'react';

export default function JourneySection() {
  const { translations } = useLanguage();
  const currentJourneySteps = journeySteps(translations);
  const [activeStep, setActiveStep] = React.useState(0);
  const stepRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-step-index') || '0', 10);
            setActiveStep(index);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0,
      }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      stepRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section id="process" className="bg-card/50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {translations.journeyTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            {translations.journeyDescription}
          </p>
        </div>
        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-8">
          <div className="relative">
             <div className="sticky top-1/3">
                <div className="relative space-y-4">
                  <div className="absolute left-4 top-4 h-full w-0.5 bg-border -z-10"></div>
                  {currentJourneySteps.map((step, index) => (
                    <div key={step.stage} className="flex items-center gap-4">
                       <div
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300",
                          activeStep >= index ? 'border-primary bg-primary/20' : 'border-border bg-card'
                        )}
                      >
                        <step.icon className={cn("h-4 w-4 transition-colors", activeStep >= index ? 'text-primary' : 'text-muted-foreground')} />
                      </div>
                      <h3 className={cn("text-lg font-semibold transition-colors", activeStep >= index ? 'text-foreground' : 'text-muted-foreground')}>{step.title}</h3>
                    </div>
                  ))}
                </div>
             </div>
          </div>
          <div className="space-y-12">
            {currentJourneySteps.map((step, index) => (
              <div
                key={step.stage}
                ref={el => stepRefs.current[index] = el}
                data-step-index={index}
                className="min-h-[200px]"
              >
                <Card className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-headline text-xl font-bold">{step.title}</h3>
                  </div>
                  <p className="mt-4 text-muted-foreground">{step.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
