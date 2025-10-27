"use client";
import Image from 'next/image';
import { clientLogos, metrics } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';

export default function PartnersSection() {
    const { translations } = useLanguage();
    const currentMetrics = metrics(translations);

    return (
        <section>
            <div className="text-center">
                <h3 className="text-lg font-semibold text-muted-foreground">
                    {translations.partnersTitle}
                </h3>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8 md:gap-x-16">
                {clientLogos.map((client) => (
                <div key={client.name} className="relative h-8 w-32 grayscale opacity-60 transition-all hover:grayscale-0 hover:opacity-100">
                    <Image
                    src={client.logo.imageUrl}
                    alt={client.name}
                    fill
                    className="object-contain"
                    sizes="128px"
                    data-ai-hint={client.logo.imageHint}
                    />
                </div>
                ))}
            </div>
            <div className="mt-20">
                <Card className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-accent/10 p-8">
                    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                        {currentMetrics.map((metric) => (
                            <div key={metric.label} className="text-center">
                                 <p className="font-headline text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
                                    {metric.value}
                                </p>
                                <p className="text-sm text-muted-foreground">{metric.label}</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </section>
    );
}
