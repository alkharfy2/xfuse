import Image from 'next/image';
import { testimonials, clientLogos } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function TestimonialsSection() {
  return (
    <section id="testimonials">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          What Our Partners Say
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          We're proud to have partnered with incredible brands. Here's what
          they have to say about our work.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="flex flex-col">
            <CardContent className="flex-1 p-6">
              <blockquote className="text-base text-foreground">
                "{testimonial.quote}"
              </blockquote>
            </CardContent>
            <div className="flex items-center gap-4 border-t p-6">
              <Avatar>
                <AvatarImage
                  src={testimonial.image.imageUrl}
                  alt={testimonial.author}
                  data-ai-hint={testimonial.image.imageHint}
                />
                <AvatarFallback>
                  {testimonial.author.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.company}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-20 text-center">
        <h3 className="text-lg font-semibold text-muted-foreground">
          Trusted by innovative companies worldwide
        </h3>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {clientLogos.map((client) => (
            <div key={client.name} className="relative h-8 w-32">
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
      </div>
    </section>
  );
}
