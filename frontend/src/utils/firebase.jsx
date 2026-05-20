// Import the functions you need from the SDKs you need
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: "AIzaSyCIN2N1m_2JffEp_kzItkyXdB2n-q5lBYs",
  authDomain: "ai-resumegenerate.firebaseapp.com",
  projectId: "ai-resumegenerate",
  storageBucket: "ai-resumegenerate.firebasestorage.app",
  messagingSenderId: "559666307428",
  appId: "1:559666307428:web:50d67167a83aef5d111a71",
  measurementId: "G-LW5LFCFB3N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };