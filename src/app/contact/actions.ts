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
  try {
    const validation = formSchema.safeParse(formData);
    if (!validation.success) {
      const errorMessages = validation.error.issues.map(issue => issue.message).join(', ');
      return { success: false, message: `Invalid form data: ${errorMessages}` };
    }

    const { name, email, company, message } = validation.data;
    
    await addDoc(collection(firestore, "contactMessages"), {
      name,
      email,
      company: company || 'Not provided',
      message,
      createdAt: serverTimestamp(),
    });
    
    return { success: true, message: 'Message saved successfully!' };

  } catch (error) {
    console.error('Error saving message to Firestore:', error);
    // Provide a more generic error message to the user
    return { success: false, message: 'An unexpected error occurred while saving your message.' };
  }
}
