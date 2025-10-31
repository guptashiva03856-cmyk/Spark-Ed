
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";

export const firebaseConfig = {
  "projectId": "studio-7014916802-61c20",
  "appId": "1:610610621977:web:3a5276b048a2c406620488",
  "apiKey": "AIzaSyBPRhYZUlWcDD8jNYR8OtL9Je5_VBAk1tI",
  "authDomain": "studio-7014916802-61c20.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "610610621977",
  "storageBucket": "studio-7014916802-61c20.appspot.com"
};

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
