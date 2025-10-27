'use client';

import { useActionState, useEffect } from 'react';
import { login } from './actions';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [state, formAction] = useActionState(login, { error: undefined, success: false });
  const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      router.push('/admin/dashboard');
    }
  }, [state, router]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900">
      <form action={formAction} className="bg-gray-800 p-8 rounded-lg shadow-md w-96">
        <h1 className="text-white text-2xl mb-6 text-center">Admin Login</h1>
        <div className="mb-4">
          <label className="block text-white mb-2" htmlFor="email">Email</label>
          <input
            className="w-full bg-gray-700 text-white rounded-md py-2 px-3"
            type="email"
            id="email"
            name="email"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-white mb-2" htmlFor="password">Password</label>
          <input
            className="w-full bg-gray-700 text-white rounded-md py-2 px-3"
            type="password"
            id="password"
            name="password"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Login
        </button>
        {state?.error && (
          <p className="text-red-500 mt-4 text-center">{state.error}</p>
        )}
      </form>
    </div>
  );
}
