// Import the functions you need from the SDKs you need
import { FIREBASE_CONFIG } from "@/config/site";
import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";
const firebaseConfig = FIREBASE_CONFIG;
// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export default firebaseApp;
