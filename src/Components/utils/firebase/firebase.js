// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";
const firebaseConfig = {
  apiKey: "AIzaSyDgSimiKHIr3JgBsjk2im35mGdlcy0nkIw",
  authDomain: "rbcimage-aed61.firebaseapp.com",
  projectId: "rbcimage-aed61",
  storageBucket: "rbcimage-aed61.appspot.com",
  messagingSenderId: "919632471361",
  appId: "1:919632471361:web:073148106860020273edc0",
  measurementId: "G-LE1ZDQYLQT",
};
// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export default firebaseApp;
