'use server';

import { firestore } from '@/firebase/client';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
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
    
    // Ensure firestore is initialized before using it.
    // The firestore object is imported from the client-side setup.
    // In a server action, this client-side setup works because Next.js
    // can handle the environment correctly.
    if (!firestore) {
      throw new Error("Firestore is not initialized.");
    }

    await addDoc(collection(firestore, "contactMessages"), {
      name,
      email,
      company: company || 'Not provided',
      message,
      createdAt: serverTimestamp(),
    });
    
    return { success: true, message: 'Message saved successfully!' };

  } catch (error: any) {
    console.error('Error saving message to Firestore:', error);
    // Return the actual error message for better debugging
    return { success: false, message: error.message || 'An unexpected error occurred while saving your message.' };
  }
}
