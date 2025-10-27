import admin from 'firebase-admin';

// Check if the environment variables are set.
const hasCredentials =
  process.env.FIREBASE_PROJECT_ID &&
  process.env.FIREBASE_CLIENT_EMAIL &&
  process.env.FIREBASE_PRIVATE_KEY;

let firestore: admin.firestore.Firestore | undefined;

// Initialize Firebase Admin only if the credentials are provided and the app is not already initialized.
if (hasCredentials && !admin.apps.length) {
  const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID as string,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL as string,
    // Replace escaped newlines from the environment variable
    privateKey: (process.env.FIREBASE_PRIVATE_KEY as string).replace(/\\n/g, '\n'),
  };

  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    firestore = admin.firestore();
  } catch (error: any) {
    console.error('Firebase admin initialization error:', error.message);
  }
} else if (admin.apps.length > 0) {
  // If the app is already initialized, just get the firestore instance.
  firestore = admin.firestore();
}

// Export the potentially undefined firestore instance.
// The code using it will need to handle the case where it's not available.
export { firestore };
