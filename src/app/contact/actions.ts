'use server';

import * as z from 'zod';
import { firestore } from '@/firebase/server';

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string(),
});

type FormData = z.infer<typeof formSchema>;

export async function sendContactMessage(formData: FormData) {
  try {
    const validation = formSchema.safeParse(formData);
    if (!validation.success) {
      return { success: false, message: 'Invalid form data.' };
    }

    const { name, email, company, message } = validation.data;
    
    await firestore.collection('contactMessages').add({
      name,
      email,
      company: company || 'Not provided',
      message,
      createdAt: new Date(),
    });
    
    return { success: true, message: 'Message saved successfully!' };

  } catch (error) {
    console.error('Error saving message to Firestore:', error);
    // Provide a more generic error message to the user
    return { success: false, message: 'An unexpected error occurred while saving your message.' };
  }
}
