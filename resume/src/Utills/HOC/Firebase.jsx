// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth , GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyBeUI2kQIaOwJ1ZFCpda4IerSuQSaLZo4I",
  authDomain: "mernai-e5138.firebaseapp.com",
  projectId: "mernai-e5138",
  storageBucket: "mernai-e5138.firebasestorage.app",
  messagingSenderId: "35095393733",
  appId: "1:35095393733:web:d278a081ce996946eb87ac",
  measurementId: "G-EJ1FPHEQLH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const analytics = getAnalytics(app);
export {auth , provider}