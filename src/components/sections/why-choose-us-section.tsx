import { whyChooseUsItems } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WhyChooseUsSection() {
  return (
    <section>
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Why Choose XFUSE?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          Our approach is built on three core pillars that guarantee exceptional results and a seamless partnership.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {whyChooseUsItems.map((item) => (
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
