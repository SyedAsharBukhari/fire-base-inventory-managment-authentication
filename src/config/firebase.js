import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyASdcUiLxy_n6j7IdhgTDiqjBRdr8N3vXk",
  authDomain: "assigment-16.firebaseapp.com",
  projectId: "assigment-16",
  storageBucket: "assigment-16.firebasestorage.app",
  messagingSenderId: "200876961362",
  appId: "1:200876961362:web:74d5a395bb65d39eb8b98b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export default auth;