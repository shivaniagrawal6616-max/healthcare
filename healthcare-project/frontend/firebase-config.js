import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBjptF06BYL4QOZNtyL9tSXSetylXxzl2s",
  authDomain: "healthcare-dd2d7.firebaseapp.com",
  projectId: "healthcare-dd2d7",
  storageBucket: "healthcare-dd2d7.firebasestorage.app",
  messagingSenderId: "932995278763",
  appId: "1:932995278763:web:d803b97c51a3d3587a14ee",
  measurementId: "G-0T5KHHHVBN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
