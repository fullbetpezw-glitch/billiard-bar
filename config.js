// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBTtJ4iMw6rn2_tTAPkguzpkl9NcLy5h8g",
  authDomain: "billiardbar-fc250.firebaseapp.com",
  projectId: "billiardbar-fc250",
  storageBucket: "billiardbar-fc250.firebasestorage.app",
  messagingSenderId: "173822624810",
  appId: "1:173822624810:web:7710fe08fb4f7c5d5d6f53",
  measurementId: "G-NC33L5TVT2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
