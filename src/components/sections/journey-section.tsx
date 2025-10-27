"use client";

import { journeySteps } from '@/lib/data';
import { useLanguage } from '@/context/language-context';
import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export default function JourneySection() {
  const { translations, language } = useLanguage();
  const currentJourneySteps = journeySteps(translations);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollYProgress, setScrollYProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const { top, height } = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Start animation when the top of the section is visible, end when the bottom leaves.
      const start = viewportHeight;
      const end = -height;
      
      const progress = (top - start) / (end - start);
      setScrollYProgress(Math.max(0, Math.min(1, progress)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="process" ref={sectionRef} className="bg-card/50 py-16 md:py-24">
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
          {/* Timeline track */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-border rounded-full"
            style={language === 'ar' ? { right: '2rem' } : { left: '2rem' }}
          >
             {/* Filled progress */}
            <div 
              className="absolute top-0 w-full bg-primary rounded-full"
              style={{ height: `${scrollYProgress * 100}%` }}
            />
          </div>

          <div className="space-y-12">
            {currentJourneySteps.map((step, index) => (
              <div 
                key={step.stage} 
                className={cn(
                  "relative flex items-center gap-8",
                  index % 2 === 1 && "md:flex-row-reverse"
                )}
              >
                <div 
                  className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-background border-2 border-primary shadow-lg"
                  style={
                    language === 'ar' 
                    ? { right: '0', transform: 'translateX(50%)' } 
                    : { left: '0', transform: 'translateX(-50%)' }
                  }
                >
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                
                <div className={cn(
                  "flex-1 p-6 rounded-lg bg-card border shadow-sm transition-all duration-300",
                  index % 2 === 1 
                    ? (language === 'ar' ? "md:mr-[calc(4rem+4rem)]" : "md:ml-[calc(4rem+4rem)]")
                    : (language === 'ar' ? "md:mr-auto" : "md:ml-auto"),
                  language === 'ar' ? "md:pr-[calc(4rem+2rem)]" : "md:pl-[calc(4rem+2rem)]"
                  
                )}>
                  <h3 className="font-semibold text-lg text-foreground">{`0${step.stage}. ${step.title}`}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                </div>

                 {/* Mobile View line connector */}
                 <div 
                  className={cn(
                    "absolute top-4 h-1 w-8 bg-border",
                    language === 'ar' ? "right-16" : "left-16"
                  )}
                 />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
