// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 👇 เอาโค้ดของคุณมาวางทับตรงนี้
const firebaseConfig = {
  apiKey: "AIzaSyCMEwJ6TvoXsLssfUKz8evkAX8u6IMqVM8",
  authDomain: "my-react-shop-9c8df.firebaseapp.com",
  projectId: "my-react-shop-9c8df",
  storageBucket: "my-react-shop-9c8df.firebasestorage.app",
  messagingSenderId: "289909708832",
  appId: "1:289909708832:web:eac6851b9ead330e6fc445"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);