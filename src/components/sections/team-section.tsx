"use client";
import Image from 'next/image';
import { teamMembers } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { Linkedin, Twitter } from 'lucide-react';

export default function TeamSection() {
  const { translations } = useLanguage();
  const currentTeamMembers = teamMembers(translations);
  const isArabic = translations.language.includes('Arabic');

  return (
    <section id="team">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          {isArabic ? 'تعرف على خبرائنا' : 'Meet Our Experts'}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          {isArabic ? 'فريق من المبدعين والمحللين الاستراتيجيين المستعدين لنقل علامتك التجارية إلى المستوى التالي.' : 'A team of creatives, strategists, and analysts ready to take your brand to the next level.'}
        </p>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {currentTeamMembers.map((member) => (
          <Card
            key={member.name}
            className="group overflow-hidden text-center transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="relative mx-auto mt-6 h-32 w-32 rounded-full overflow-hidden border-4 border-background group-hover:border-primary/50 transition-colors duration-300">
              <Image
                src={member.image.imageUrl}
                alt={member.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="128px"
                data-ai-hint={member.image.imageHint}
              />
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold font-headline">{member.name}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>
              <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
              <div className="mt-4 flex justify-center space-x-4">
                 <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
                 <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
