'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(state: { error?: string }, formData: FormData) {
  const email = formData.get('email');
  const password = formData.get('password');

  if (email === 'alkharfy@outlook.com' && password === '01029010778') {
    const cookieStore = cookies();
    cookieStore.set('session', 'admin', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });
    // Instead of redirecting here, we return a success state
    // to be handled by the client component.
    return { success: true };
  } else {
    return { error: 'Invalid email or password' };
  }
}

export async function logout() {
    const cookieStore = cookies();
    cookieStore.delete('session');
    redirect('/admin');
}
