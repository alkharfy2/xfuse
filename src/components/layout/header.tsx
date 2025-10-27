"use client";

import * as React from 'react';
import Link from 'next/link';
import { Menu, X, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/icons';
import { useLanguage } from '@/context/language-context';
import { navItems } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { language, toggleLanguage, translations } = useLanguage();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const currentNavItems = navItems(translations);


  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'border-b border-border/60 bg-background/80 backdrop-blur-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center space-x-6 md:flex">
          {currentNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.title}
            </a>
          ))}
        </nav>
        <div className="hidden items-center space-x-4 md:flex">
           <Button
            onClick={toggleLanguage}
            variant="ghost"
            size="icon"
            aria-label="Toggle language"
          >
            <Languages className="h-5 w-5" />
          </Button>
          <Button asChild
            className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold hover:opacity-90 transition-opacity"
          >
            <Link href="/contact">{translations.startYourJourney}</Link>
          </Button>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}

const MobileMenu = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toggleLanguage, translations } = useLanguage();
  const currentNavItems = navItems(translations);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild className="md:hidden">
        <Button variant="ghost" size="icon">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[80%]">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="flex h-full flex-col p-4">
          <div className="mb-8 flex items-center justify-between">
            <Logo />
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <X className="h-6 w-6" />
                <span className="sr-only">Close menu</span>
              </Button>
            </SheetTrigger>
          </div>
          <nav className="flex flex-col space-y-4">
            {currentNavItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-foreground"
              >
                {item.title}
              </a>
            ))}
             <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-foreground"
            >
              {translations.startYourJourney}
            </Link>
          </nav>
           <Button
            onClick={toggleLanguage}
            variant="outline"
            className="mt-8"
          >
            <Languages className="mr-2 h-5 w-5" />
            {translations.language}
          </Button>
          <Button
            asChild
            size="lg"
            className="mt-4 w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold"
          >
             <Link href="/contact" onClick={() => setIsOpen(false)}>{translations.startYourJourney}</Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
