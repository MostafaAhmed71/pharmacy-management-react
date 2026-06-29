import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAz4EUIHn5Gv9_Yfyl3i6AARbsG4zL7yDQ",
  authDomain: "mostafa-b8600.firebaseapp.com",
  projectId: "mostafa-b8600",
  storageBucket: "mostafa-b8600.firebasestorage.app",
  messagingSenderId: "57161964828",
  appId: "1:57161964828:web:8a6e80399835db0aa46ed9",
  measurementId: "G-8DJNS0MXQP"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);