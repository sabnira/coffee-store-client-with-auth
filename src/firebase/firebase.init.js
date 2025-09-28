// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBRK56MhD-pULN4YIarA0OE5ZHuVFiiV58",
  authDomain: "coffee-store-ec463.firebaseapp.com",
  projectId: "coffee-store-ec463",
  storageBucket: "coffee-store-ec463.firebasestorage.app",
  messagingSenderId: "779829959764",
  appId: "1:779829959764:web:6c0eff6bff7e6a85b961c1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);