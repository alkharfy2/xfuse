"use client";

import { metrics } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState, useRef } from 'react';

const AnimatedCounter = ({ endValue }: { endValue: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isNumeric = !isNaN(endValue);

  useEffect(() => {
    if (!isNumeric) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          let startTimestamp: number | null = null;
          
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentCount = Math.floor(progress * (endValue - start) + start);
            setCount(currentCount);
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
  }, [endValue, isNumeric]);

  if (!isNumeric) {
    return <span ref={ref}>{endValue}</span>;
  }

  return <span ref={ref}>{count}</span>;
};


export default function MetricsSection() {
  return (
    <section className="bg-card/50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          {metrics.map((metric) => {
            const valueString = metric.value.replace(/[^0-9.]/g, '');
            const endValue = parseFloat(valueString);
            const prefix = metric.value.startsWith('$') ? '$' : '';
            const suffix = metric.value.endsWith('%') ? '%' : metric.value.endsWith('+') ? '+' : '';

            return (
              <Card key={metric.label} className="bg-transparent border-none shadow-none text-center">
                <CardHeader className="p-2">
                  <metric.icon className="mx-auto h-8 w-8 bg-gradient-to-r from-[#FF9800] to-[#2196F3] bg-clip-text text-transparent" />
                </CardHeader>
                <CardContent className="p-2">
                  <p className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                    {prefix}
                    <AnimatedCounter endValue={endValue} />
                    {suffix}
                  </p>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
