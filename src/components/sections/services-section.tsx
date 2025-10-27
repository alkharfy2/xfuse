"use client";

import * as React from 'react';
import { services } from '@/lib/data';
import type { Service } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ServicesSection() {
  const [selectedService, setSelectedService] = React.useState<Service | null>(
    null
  );

  return (
    <section id="services">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          What We Do
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          We offer a comprehensive suite of digital marketing services
          designed to fuel your growth at every stage.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Card
            key={service.title}
            className="flex cursor-pointer flex-col justify-between text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/10"
            onClick={() => setSelectedService(service)}
          >
            <CardHeader>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <service.icon className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="font-headline text-xl">
                {service.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {service.shortDescription}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="sm:max-w-[480px]">
          {selectedService && (
            <>
              <DialogHeader>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-lg bg-accent/10">
                  <selectedService.icon className="h-8 w-8 text-accent" />
                </div>
                <DialogTitle className="text-2xl font-headline">
                  {selectedService.title}
                </DialogTitle>
                <DialogDescription className="text-lg">
                  {selectedService.longDescription}
                </DialogDescription>
              </DialogHeader>
              <Button
                 className="mt-4 bg-gradient-to-r from-[#FF9800] to-[#2196F3] text-primary-foreground font-bold hover:opacity-90 transition-opacity"
                 onClick={() => setSelectedService(null)}
              >
                Discuss This Service
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
