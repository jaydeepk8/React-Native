// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDfofQFYs-yitNEQapA5k4Om-fP9qnLD4g",
  authDomain: "rnauth-55474.firebaseapp.com",
  projectId: "rnauth-55474",
  storageBucket: "rnauth-55474.appspot.com",
  messagingSenderId: "458092844962",
  appId: "1:458092844962:web:01b23a84bcaef6a8ba84fb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
