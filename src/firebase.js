import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCkXikzZxCbButMRlZFVHKr_GwaAydDll4",
  authDomain: "job-tracker-9f3e4.firebaseapp.com",
  projectId: "job-tracker-9f3e4",
  storageBucket: "job-tracker-9f3e4.firebasestorage.app",
  messagingSenderId: "997614742079",
  appId: "1:997614742079:web:becd6b6355e4e401d7268a",
  measurementId: "G-9J23CJZZMJ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);