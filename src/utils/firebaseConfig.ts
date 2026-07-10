import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, collection } from "firebase/firestore";

if (!process.env.REACT_APP_FIREBASE_API_KEY) {
  console.warn(
    "Firebase API key is missing. The application might crash during API requests. " +
    "Please make sure to configure your environment variables."
  );
}

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "placeholder-api-key",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "placeholder-auth-domain",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "placeholder-project-id",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "placeholder-storage-bucket",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "placeholder-messaging-sender-id",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "placeholder-app-id",
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || "placeholder-measurement-id",
};

const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);
export const firebaseDB = getFirestore(app);

export const usersRef = collection(firebaseDB, "users");
export const pokemonListRef = collection(firebaseDB, "pokemonList");
