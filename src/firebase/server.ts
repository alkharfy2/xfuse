
import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const app = !getApps().length
  ? initializeApp({
      // The project ID is read from the environment variable set for the client-side Firebase config.
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    })
  : getApp();

const firestore = getFirestore(app);

export { app, firestore };
