"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';
import { Mail, Phone, MapPin } from 'lucide-react';
import { sendContactMessage } from './actions';
import { useState } from 'react';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  company: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const { toast } = useToast();
  const { translations, language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const result = await sendContactMessage(data);

    if (result.success) {
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We will get back to you shortly.",
      });
      form.reset();
    } else {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: result.message || "Could not send the message. Please try again later.",
      });
    }
    setIsSubmitting(false);
  };
  
  const isArabic = language === 'ar';

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            {isArabic ? 'تواصل معنا' : 'Contact Us'}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {isArabic ? 'هل لديك فكرة مشروع؟ دعنا نساعدك على تحقيقها.' : "Have a project in mind? Let's build something great together."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-card p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold font-headline mb-6">{isArabic ? 'ابدأ رحلتك' : 'Start Your Journey'}</h2>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{isArabic ? 'الاسم' : 'Name'}</FormLabel>
                        <FormControl>
                            <Input placeholder={isArabic ? 'اسمك الكامل' : 'Your full name'} {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{isArabic ? 'البريد الإلكتروني' : 'Email'}</FormLabel>
                        <FormControl>
                            <Input placeholder={isArabic ? 'you@example.com' : 'you@example.com'} {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{isArabic ? 'الشركة (اختياري)' : 'Company (Optional)'}</FormLabel>
                        <FormControl>
                            <Input placeholder={isArabic ? 'اسم شركتك' : 'Your company name'} {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{isArabic ? 'رسالتك' : 'Message'}</FormLabel>
                        <FormControl>
                            <Textarea placeholder={isArabic ? 'كيف يمكننا مساعدتك؟' : 'How can we help you?'} {...field} rows={5} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold hover:opacity-90 transition-opacity" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (isArabic ? 'جار الإرسال...' : 'Sending...') : (isArabic ? 'إرسال الرسالة' : 'Send Message')}
                    </Button>
                </form>
                </Form>
            </div>
            <div className="flex flex-col justify-center space-y-8">
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Mail className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">{isArabic ? 'البريد الإلكتروني' : 'Email'}</h3>
                        <p className="text-muted-foreground">{isArabic ? 'تواصل معنا مباشرة' : 'Reach out to us directly'}</p>
                        <a href="mailto:contact@xfuse.com" className="text-primary hover:underline">contact@xfuse.com</a>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Phone className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">{isArabic ? 'الهاتف' : 'Phone'}</h3>
                        <p className="text-muted-foreground">{isArabic ? 'تحدث مع فريقنا' : 'Speak with our team'}</p>
                        <a href="tel:+1234567890" className="text-primary hover:underline">+1 (234) 567-890</a>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">{isArabic ? 'واتساب' : 'WhatsApp'}</h3>
                        <p className="text-muted-foreground">{isArabic ? 'للتواصل السريع' : 'For quick chats'}</p>
                         <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{isArabic ? 'ابدأ المحادثة' : 'Start a chat'}</a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
