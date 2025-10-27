"use client";
import Image from 'next/image';
import { testimonials } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

export default function TestimonialsSection() {
  const { translations } = useLanguage();
  const currentTestimonials = testimonials(translations);
  return (
    <section id="testimonials">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          {translations.testimonialsTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          {translations.testimonialsDescription}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {currentTestimonials.map((testimonial, index) => (
          <Card key={index} className="flex flex-col">
            <CardContent className="flex flex-1 flex-col p-6">
              <div className="mb-4 flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="flex-1 text-base text-foreground">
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
    </section>
  );
}
