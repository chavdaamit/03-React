import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDwV-FJMIAKlIdWHXVspGRmEAJ6Iy0gnsM",
  authDomain: "fir-2e9ec.firebaseapp.com",
  projectId: "fir-2e9ec",
  storageBucket: "fir-2e9ec.firebasestorage.app",
  messagingSenderId: "212746008627",
  appId: "1:212746008627:web:e7fe27919bf4e30b6f4b46",
  measurementId: "G-G790H8DJ3D",
};

const app = initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);

export const googleAuthProvider = new GoogleAuthProvider();
export default app;
