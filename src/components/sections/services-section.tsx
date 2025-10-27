"use client";

import * as React from 'react';
import { services } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '../ui/badge';
import { CheckCircle } from 'lucide-react';

export default function ServicesSection() {
  const [activeTab, setActiveTab] = React.useState(services[0].id);

  return (
    <section id="services">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Our Services
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          We offer a comprehensive suite of digital marketing services designed to fuel your growth at every stage.
        </p>
      </div>

      <Tabs defaultValue={services[0].id} className="mt-12 w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          {services.map((service) => (
            <TabsTrigger key={service.id} value={service.id}>{service.title}</TabsTrigger>
          ))}
        </TabsList>
        {services.map((service) => (
          <TabsContent key={service.id} value={service.id}>
            <Card className="border-none bg-transparent shadow-none">
              <CardContent className="p-6">
                <div className="grid gap-8 md:grid-cols-2 md:items-center">
                  <div>
                    <h3 className="text-2xl font-bold font-headline">{service.longTitle}</h3>
                    <p className="mt-4 text-muted-foreground">{service.description}</p>
                    <ul className="mt-6 space-y-3">
                      {service.points.map((point, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-primary" />
                          <span className="font-medium">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                      src={service.image.imageUrl}
                      alt={service.longTitle}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      data-ai-hint={service.image.imageHint}
                    />
                     {service.id === 'advertising' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 p-4">
                            <Card className="w-full max-w-md bg-white/10 backdrop-blur-sm">
                                <CardHeader>
                                    <CardTitle className="text-white">Performance Stats</CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-3 gap-4 text-white">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold">12,450</p>
                                        <p className="text-sm text-white/80">Clicks</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold">$4,870</p>
                                        <p className="text-sm text-white/80">Cost</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold">1,260</p>
                                        <p className="text-sm text-white/80">Conversions</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
