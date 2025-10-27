'use server';

import * as z from 'zod';
import { Resend } from 'resend';

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string(),
});

type FormData = z.infer<typeof formSchema>;

// Important: You need to set up an environment variable for your email provider's API key.
// For example, for Resend, create a .env.local file in your project root and add:
// RESEND_API_KEY=your_api_key_here
// You can get an API key from https://resend.com
const resend = new Resend(process.env.RESEND_API_KEY);
const toEmail = 'X-FUSE@OUTLOOK.COM';

export async function sendContactMessage(formData: FormData) {
  try {
    const validation = formSchema.safeParse(formData);
    if (!validation.success) {
      return { success: false, message: 'Invalid form data.' };
    }

    const { name, email, company, message } = validation.data;

    // In a real app, you would use a library like 'resend' or 'nodemailer' to send the email.
    // The following is a simulation.
    console.log('Sending email with the following data:', { name, email, company, message });
    
    // Example using Resend:
    // const { data, error } = await resend.emails.send({
    //   from: 'onboarding@resend.dev', // This must be a domain you have verified with Resend
    //   to: toEmail,
    //   subject: `New Contact Form Message from ${name}`,
    //   html: `
    //     <p><strong>Name:</strong> ${name}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Company:</strong> ${company || 'Not provided'}</p>
    //     <p><strong>Message:</strong></p>
    //     <p>${message}</p>
    //   `,
    // });

    // if (error) {
    //   console.error('Email sending error:', error);
    //   return { success: false, message: 'Failed to send email.' };
    // }

    // This is a placeholder for success, as we are not sending a real email.
    // Remove this timeout and uncomment the Resend block above when you have an API key.
    await new Promise(resolve => setTimeout(resolve, 1000));


    return { success: true, message: 'Message sent successfully!' };
  } catch (error) {
    console.error(error);
    return { success: false, message: 'An unexpected error occurred.' };
  }
}
