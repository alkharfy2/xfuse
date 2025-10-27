"use client";
import { journeySteps } from '@/lib/data';
import { useLanguage } from '@/context/language-context';
import React from 'react';

const Path = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 1000 400"
    preserveAspectRatio="none"
    className="absolute top-0 left-0"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M50,50 C250,50 250,200 450,200 S650,350 850,350"
      stroke="hsl(var(--primary))"
      strokeWidth="4"
      fill="none"
      strokeDasharray="10 5"
      className="opacity-20"
    />
  </svg>
);

export default function JourneySection() {
  const { translations } = useLanguage();
  const currentJourneySteps = journeySteps(translations);

  const getStepPosition = (index: number) => {
    switch (index) {
      case 0: return { top: '0%', left: '5%' };
      case 1: return { top: '15%', left: '25%' };
      case 2: return { top: '45%', left: '45%' };
      case 3: return { top: '55%', left: '65%' };
      case 4: return { top: '85%', left: '85%' };
      case 5: return { top: '70%', left: '5%' }; // Custom position for the 6th element to wrap
      default: return { top: '0%', left: '0%' };
    }
  };
  
  // Custom path for 6 steps
  const CustomPath = () => (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1000 600" // Adjusted viewBox for more vertical space
      preserveAspectRatio="none"
      className="absolute top-0 left-0 -z-10"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 100 50 C 250 50, 300 150, 500 150 S 700 250, 900 250 C 900 350, 700 350, 500 450 S 300 550, 100 550"
        stroke="hsl(var(--primary))"
        strokeWidth="3"
        fill="none"
        strokeDasharray="8 4"
        strokeLinecap="round"
        className="opacity-30"
      />
    </svg>
  );

  const positions = [
    { top: '8.33%', left: '10%' },   // 1/12
    { top: '25%', left: '50%' },     // 3/12
    { top: '41.67%', left: '90%' },  // 5/12
    { top: '58.33%', left: '90%' },  // 7/12
    { top: '75%', left: '50%' },     // 9/12
    { top: '91.67%', left: '10%' },  // 11/12
  ];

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

        <div className="relative mt-16 hidden md:block" style={{ height: '600px' }}>
          <CustomPath />
          {currentJourneySteps.map((step, index) => {
             const { top, left } = positions[index];
            return (
              <div
                key={step.stage}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{ top, left }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background border-2 border-primary shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-primary/20">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mt-3 font-semibold text-lg text-foreground">{`0${step.stage}. ${step.title}`}</h3>
                  <p className="mt-1 text-sm text-muted-foreground max-w-48">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile View */}
        <div className="mt-12 space-y-8 md:hidden">
          {currentJourneySteps.map((step) => (
            <div key={step.stage} className="flex items-start gap-4">
               <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{`0${step.stage}. ${step.title}`}</h3>
                <p className="mt-1 text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
