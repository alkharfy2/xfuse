"use client";

import { journeySteps } from '@/lib/data';
import { useLanguage } from '@/context/language-context';
import { cn } from '@/lib/utils';

export default function JourneySection() {
  const { translations } = useLanguage();
  const currentJourneySteps = journeySteps(translations);

  // Split steps into rows of 3 for the zig-zag pattern
  const rows = [];
  for (let i = 0; i < currentJourneySteps.length; i += 3) {
    rows.push(currentJourneySteps.slice(i, i + 3));
  }

  return (
    <section id="process" className="bg-card/50 py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {translations.journeyTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            {translations.journeyDescription}
          </p>
        </div>

        <div className="relative mt-16 md:mt-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
            {currentJourneySteps.map((step, index) => (
              <div
                key={step.stage}
                className="relative flex flex-col items-center text-center"
              >
                {/* Connecting lines for Desktop */}
                {index < currentJourneySteps.length - 1 && (
                  <div
                    className={cn(
                      'hidden md:block absolute top-1/2 -translate-y-1/2 h-1 w-full bg-border -z-10',
                      (index + 1) % 3 === 0 ? 'hidden' : 'block' // Hide line for every 3rd item
                    )}
                    style={{
                      left: '50%',
                    }}
                  />
                )}
                 {/* Vertical Connector for 3rd item */}
                 {index === 2 && (
                    <div className="hidden md:block absolute top-1/2 left-full h-full w-1 bg-border -z-10" />
                 )}


                <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-background border-2 border-primary shadow-lg">
                  <span className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                    {`0${step.stage}`}
                  </span>
                  <step.icon className="h-10 w-10 text-primary" />
                </div>
                
                <h3 className="font-semibold text-lg text-foreground mt-2">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}