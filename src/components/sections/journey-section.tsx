"use client";

import { journeySteps } from '@/lib/data';
import { useLanguage } from '@/context/language-context';
import { cn } from '@/lib/utils';

export default function JourneySection() {
  const { translations } = useLanguage();
  const currentJourneySteps = journeySteps(translations);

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
          <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 md:gap-y-16">
            {currentJourneySteps.map((step, index) => (
              <div
                key={step.stage}
                className="group relative flex transform flex-col items-center p-4 text-center transition-transform duration-300 hover:scale-105"
              >
                {/* Connecting lines for Desktop */}
                {index < currentJourneySteps.length - 1 && (
                   <div
                   className={cn(
                     'hidden lg:block absolute top-1/2 -translate-y-1/2 h-1 w-[calc(100%_+_2rem)] bg-border -z-10',
                     {
                       'hidden': (index + 1) % 3 === 0,
                       'right-[-1rem]': index % 3 === 0 || index % 3 === 1,
                     }
                   )}
                   style={{
                     left: 'auto',
                   }}
                 >
                   <div className="absolute top-1/2 right-[-0.5rem] h-0 w-0 -translate-y-1/2 border-y-8 border-y-transparent border-l-[12px] border-l-primary/50"></div>
                 </div>
                )}
                
                {/* Vertical connector for end of row */}
                {(index + 1) % 3 === 0 && index < currentJourneySteps.length - 1 && (
                     <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-[calc(100%_+_1rem)] h-[calc(100%_+_4rem)] w-1 bg-border -z-10">
                        <div className="absolute bottom-[-0.5rem] left-1/2 -translate-x-1/2 h-0 w-0 border-x-8 border-x-transparent border-t-[12px] border-t-primary/50"></div>
                     </div>
                )}

                <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary/20 bg-card shadow-lg transition-all duration-300 group-hover:border-primary/50 group-hover:bg-primary/10">
                  <div className="absolute flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-10 w-10" />
                  </div>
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
