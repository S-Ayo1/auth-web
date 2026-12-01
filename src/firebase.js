import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBiN4hI92eMYPq1qElrVujsORqwaj3-txI",
  authDomain: "auth-practice-86c76.firebaseapp.com",
  projectId: "auth-practice-86c76",
  storageBucket: "auth-practice-86c76.firebasestorage.app",
  messagingSenderId: "553590938034",
  appId: "1:553590938034:web:86449e654a84715694ecab"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);