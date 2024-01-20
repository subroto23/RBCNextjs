"use client";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// const firebaseConfig = {
//   apiKey: `${process.env.VITE_REACT_APP_API_KEY_FIREBASE}`,
//   authDomain: `${process.env.VITE_REACT_APP_AUTH_DOMAIN}`,
//   projectId: `${process.env.VITE_REACT_APP_PROJECT_ID}`,
//   storageBucket: `${process.env.VITE_REACT_APP_STORAGE_BUCKET}`,
//   messagingSenderId: `${process.env.VITE_REACT_APP_MESSAGING_ID_FIREBASE}`,
//   appId: `${process.env.VITE_REACT_APP_APP_ID_FIREBASE}`,
//   measurementId: `${process.env.VITE_REACT_APP_MEASERMENT_ID_FIREBASE}`,
// };

const firebaseConfig = {
  apiKey: "AIzaSyDgSimiKHIr3JgBsjk2im35mGdlcy0nkIw",
  authDomain: "rbcimage-aed61.firebaseapp.com",
  projectId: "rbcimage-aed61",
  storageBucket: "rbcimage-aed61.appspot.com",
  messagingSenderId: "919632471361",
  appId: "1:919632471361:web:073148106860020273edc0",
  measurementId: "G-LE1ZDQYLQT",
};
//
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getFirestore(app);
const dbStorage = getStorage();
export { auth, storage, dbStorage };
