"use client";
import { whyChooseUsItems } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';

export default function WhyChooseUsSection() {
  const { translations } = useLanguage();
  const currentWhyChooseUsItems = whyChooseUsItems(translations);
  return (
    <section>
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          {translations.whyChooseUsTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          {translations.whyChooseUsDescription}
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {currentWhyChooseUsItems.map((item) => (
          <Card key={item.title} className="text-center">
            <CardHeader>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                <item.icon className="h-8 w-8 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
              <p className="mt-3 text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
