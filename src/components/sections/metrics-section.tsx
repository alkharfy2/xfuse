"use client";

import { metrics } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState, useRef } from 'react';
import { useLanguage } from '@/context/language-context';

const AnimatedCounter = ({
  endValue,
  isFloat,
}: {
  endValue: number;
  isFloat: boolean;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          let startTimestamp: number | null = null;

          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min(
              (timestamp - startTimestamp) / duration,
              1
            );
            const currentVal = progress * (endValue - start) + start;

            if (isFloat) {
              setCount(parseFloat(currentVal.toFixed(1)));
            } else {
              setCount(Math.floor(currentVal));
            }

            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };

          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [endValue, isFloat]);

  return <span ref={ref}>{isFloat ? count.toFixed(1) : count}</span>;
};

export default function MetricsSection() {
  const { translations } = useLanguage();
  const currentMetrics = metrics(translations);
  return (
    <section className="bg-card/50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          {currentMetrics.map((metric) => {
            const isFloat = metric.value.includes('.');
            const valueString = metric.value.replace(/[^0-9.]/g, '');
            const endValue = parseFloat(valueString);
            const prefix = metric.value.startsWith('$') ? '$' : '';
            const suffix =
              metric.value.endsWith('%') ||
              metric.value.endsWith('x') ||
              metric.value.endsWith('+') ||
              metric.value.endsWith('M+')
                ? metric.value.substring(valueString.length)
                : '';

            return (
              <Card
                key={metric.label}
                className="border-none bg-transparent text-center shadow-none"
              >
                <CardHeader className="p-2">
                  <metric.icon className="mx-auto h-8 w-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" />
                </CardHeader>
                <CardContent className="p-2">
                  <p className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    {prefix}
                    <AnimatedCounter endValue={endValue} isFloat={isFloat} />
                    {suffix}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {metric.label}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
