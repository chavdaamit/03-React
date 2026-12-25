import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDij9zNzyIbbkEuArK2ISivDyOYfFUni1Y",
  authDomain: "wanderly-ecf6e.firebaseapp.com",
  projectId: "wanderly-ecf6e",
  storageBucket: "wanderly-ecf6e.firebasestorage.app",
  messagingSenderId: "607522159776",
  appId: "1:607522159776:web:f128aea17ad2e24648ddc5",
  measurementId: "G-3ZBCRTFEST",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
