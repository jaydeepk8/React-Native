import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyB1dgFHeEMEDx5BBEgewwGXOnaT5r4gbNM",
  authDomain: "rn-builtz.firebaseapp.com",
  projectId: "rn-builtz",
  storageBucket: "rn-builtz.appspot.com",
  messagingSenderId: "475787792878",
  appId: "1:475787792878:web:63bb650110de1de0bffeff"
};


const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();


const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { auth };
