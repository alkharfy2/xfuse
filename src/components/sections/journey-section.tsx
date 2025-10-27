"use client";
import { journeySteps } from '@/lib/data';
import { useLanguage } from '@/context/language-context';

export default function JourneySection() {
  const { translations } = useLanguage();
  const currentJourneySteps = journeySteps(translations);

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
        <div className="relative mt-12">
          {/* Dotted line */}
          <div className="absolute left-1/2 top-10 hidden h-[calc(100%-5rem)] w-0.5 -translate-x-1/2 border-l-2 border-dashed border-border md:block"></div>

          <div className="grid gap-8 md:grid-cols-2">
            {currentJourneySteps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={step.stage}
                  className={`flex items-start gap-6 md:gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } ${index > 0 ? 'mt-0 md:mt-16' : ''}`}
                >
                  <div
                    className={`relative flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-card shadow-md ${
                      isEven ? 'md:ml-auto' : 'md:mr-auto'
                    }`}
                  >
                    <div className="absolute h-full w-full rounded-full bg-gradient-to-r from-primary via-purple-500 to-accent opacity-20"></div>
                    <span className="font-headline text-2xl font-bold">{step.stage}</span>
                    {/* Connector line for mobile */}
                    {index < currentJourneySteps.length - 1 && (
                       <div className="absolute top-full left-1/2 mt-2 h-16 w-0.5 -translate-x-1/2 border-l-2 border-dashed border-border md:hidden"></div>
                    )}
                  </div>
                  <div className={`text-left ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    <h3 className="text-xl font-bold font-headline">{step.title}</h3>
                    <p className="mt-2 text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
