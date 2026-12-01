"use client";
import { FIREBASE_CONFIG } from "@/config/site";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = FIREBASE_CONFIG;
//
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getFirestore(app);
const dbStorage = getStorage();
export { auth, storage, dbStorage };
