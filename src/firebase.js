// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBwhkTDXetRHVtl5KyIfnR52LYfsvaULUI",
  authDomain: "tharamarriagehall.firebaseapp.com",
  projectId: "tharamarriagehall",
  storageBucket: "tharamarriagehall.firebasestorage.app",
  messagingSenderId: "25937810143",
  appId: "1:25937810143:web:80f59e05c29598d6f74f6a",
  measurementId: "G-2NJY8WBTRZ"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };