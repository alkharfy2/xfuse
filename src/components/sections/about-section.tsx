"use client";
import Image from 'next/image';
import { coreValues } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';

export default function AboutSection() {
  const { translations } = useLanguage();
  const currentCoreValues = coreValues(translations);

  return (
    <section id="about">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          {translations.coreValuesTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          {translations.coreValuesDescription}
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {currentCoreValues.map((value) => (
          <Card
            key={value.title}
            className="group overflow-hidden border-2 border-transparent transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={value.image.imageUrl}
                alt={value.image.description}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={value.image.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <value.icon className="h-7 w-7 text-primary" />
                <h3 className="text-xl font-bold font-headline">{value.title}</h3>
              </div>
              <p className="mt-3 text-muted-foreground">{value.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
