import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId: string;
}
const firebaseConfig: FirebaseConfig = {
  apiKey: "AIzaSyCrBfbPElZ9_YLKwGKS_yQB7MrU3ZLR5qA",
  authDomain: "weding-max.firebaseapp.com",
  projectId: "weding-max",
  storageBucket: "weding-max.firebasestorage.app",
  messagingSenderId: "666665777515",
  appId: "1:666665777515:web:26463529317fda9178f42e",
  measurementId: "G-VY066TTWC2",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
import { getAuth, signInAnonymously } from "firebase/auth";
export const auth = getAuth();
signInAnonymously(auth).catch((error) => {
  console.error("Firebase auth error", error);
});

export default app;
