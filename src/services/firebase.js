import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDI8mFc0dWwtm7Wpzq9BvQzldRMOQhzKcs",
  authDomain: "study-tracker-c6386.firebaseapp.com",
  projectId: "study-tracker-c6386",
  storageBucket: "study-tracker-c6386.firebasestorage.app",
  messagingSenderId: "340998366836",
  appId: "1:340998366836:web:07bb171e16fa0ea2bf1321",
  measurementId: "G-KWJ773M6DS"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);