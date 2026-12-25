
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "prepzone-fe0d9.firebaseapp.com",
  projectId: "prepzone-fe0d9",
  storageBucket: "prepzone-fe0d9.firebasestorage.app",
  messagingSenderId: "279381400289",
  appId: "1:279381400289:web:975f4bc47e3d43a2de35a0",
};

const app = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
