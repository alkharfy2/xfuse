import * as admin from 'firebase-admin';

// Check if the app is already initialized to prevent errors
if (!admin.apps.length) {
  try {
    // When running in a Google Cloud environment, application default credentials
    // are automatically discovered.
    admin.initializeApp();
  } catch (e) {
    console.error('Firebase admin initialization error', e);
  }
}

// Export firestore and auth instances
export const firestore = admin.firestore();
export const auth = admin.auth();
