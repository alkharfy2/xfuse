import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto px-4 pt-24 pb-16 text-center md:pt-32 md:pb-24">
        <div className="absolute inset-0 -z-10 bg-grid-white/[0.05]"></div>
        <div
          className="absolute -top-1/4 left-1/2 -z-20 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
          aria-hidden="true"
        ></div>
         <div
          className="absolute -bottom-1/4 right-1/4 -z-20 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
          aria-hidden="true"
        ></div>
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Transform Your Brand with{' '}
          <span className="bg-gradient-to-r from-primary via-purple-600 to-accent bg-clip-text text-transparent">
            Digital Excellence
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          XFUSE crafts digital marketing strategies that boost growth, engagement, and deliver measurable results.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold hover:opacity-90 transition-opacity"
          >
            Start Your Journey
          </Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
