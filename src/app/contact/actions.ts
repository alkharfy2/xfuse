'use server';

import { firestore } from '@/firebase/server';
import { FieldValue } from 'firebase-admin/firestore';
import * as z from 'zod';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  company: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

export async function sendContactMessage(formData: FormData) {
  const validation = formSchema.safeParse(formData);
  if (!validation.success) {
    const errorMessages = validation.error.issues.map(issue => issue.message).join(', ');
    return { success: false, message: `Invalid form data: ${errorMessages}` };
  }

  try {
    const { name, email, company, message } = validation.data;
    
    if (!firestore) {
      throw new Error("Firestore is not initialized. Please check your server environment variables for Firebase Admin credentials.");
    }

    const contactMessagesRef = firestore.collection('contactMessages');
    await contactMessagesRef.add({
      name,
      email,
      company: company || 'Not provided',
      message,
      createdAt: FieldValue.serverTimestamp(),
    });
    
    return { success: true, message: 'Message saved successfully!' };

  } catch (error: any) {
    console.error('Error saving message to Firestore:', error);
    return { success: false, message: error.message || 'An unexpected error occurred while saving your message.' };
  }
}
