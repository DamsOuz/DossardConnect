// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDYVEbD7g2J16XrTlH_kPSJ3yJfv4sdRZk",
  authDomain: "dossardconnect.firebaseapp.com",
  projectId: "dossardconnect",
  storageBucket: "dossardconnect.firebasestorage.app",
  messagingSenderId: "550760007275",
  appId: "1:550760007275:web:74d0a4c7f69d94621a132e",
  measurementId: "G-L97M891R3T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);