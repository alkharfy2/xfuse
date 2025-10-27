import * as admin from 'firebase-admin';

let app: admin.app.App;

if (!admin.apps.length) {
  app = admin.initializeApp();
} else {
  app = admin.app();
}

const firestore = admin.firestore(app);

export { firestore };
