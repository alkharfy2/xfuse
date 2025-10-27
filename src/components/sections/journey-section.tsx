"use client";

import { journeySteps } from '@/lib/data';
import { useLanguage } from '@/context/language-context';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const Hexagon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 115.47"
    className={cn("absolute inset-0 h-full w-full", className)}
    style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
  >
    <path d="M50,0,93.3,25,93.3,75,50,100,6.7,75,6.7,25,50,0Z" />
  </svg>
);


export default function JourneySection() {
  const { translations } = useLanguage();
  const currentJourneySteps = journeySteps(translations);

  return (
    <section id="process" className="overflow-hidden bg-gradient-to-b from-card/10 via-accent/5 to-card/10 py-16 md:py-24">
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
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 -z-10 h-full w-px -translate-x-1/2 bg-border/50"></div>
          
          <TooltipProvider>
            <div className="space-y-12">
              {currentJourneySteps.map((step, index) => (
                <div
                  key={step.stage}
                  className={cn(
                    "group relative flex w-full items-center",
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center",
                      index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                    )}
                  >
                    {/* The icon/hexagon */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="relative z-10 flex h-28 w-28 flex-shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                          <Hexagon className="fill-background stroke-primary/20 stroke-2 transition-all duration-300 group-hover:fill-primary/10 group-hover:stroke-primary/50" />
                           <div className="absolute flex h-24 w-24 items-center justify-center rounded-full transition-colors duration-300">
                             <step.icon className="h-10 w-10 text-primary transition-colors duration-300 group-hover:text-accent" />
                           </div>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side={index % 2 === 0 ? 'right' : 'left'}>
                        <p className="font-bold">{step.title}</p>
                      </TooltipContent>
                    </Tooltip>
                    
                    {/* Horizontal connector and text */}
                    <div
                      className={cn(
                        "relative w-full max-w-sm",
                         index % 2 === 0 ? "pl-8 text-left" : "pr-8 text-right"
                      )}
                    >
                       <div className={cn(
                        "absolute top-1/2 h-px w-8 -translate-y-1/2 bg-border/50",
                        index % 2 === 0 ? "left-0" : "right-0"
                      )}></div>
                      <h3 className="font-headline text-xl font-bold">{step.title}</h3>
                      <p className="mt-2 text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TooltipProvider>
        </div>
      </div>
    </section>
  );
}
