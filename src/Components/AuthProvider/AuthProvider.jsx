"use client";
import { createContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../Config/FirebaseConfig";
import axios from "axios";
export const AuthContext = createContext(null);

//
const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  //Firebase Registation
  const handleRegistationFireBase = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  //  Update User
  const handleUpdateUser = async (name, photoUrl) => {
    setLoading(true);
    return await updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoUrl,
    });
  };

  //   Google Login
  const provider = new GoogleAuthProvider();
  const handleGLogin = async () => {
    setLoading(true);
    return await signInWithPopup(auth, provider);
  };

  //Reset Password
  const handleResetPassword = (email) => {
    setLoading(true);
    return sendPasswordResetEmail(auth, email);
  };

  //
  //User LogIn
  const LogInFirebaseUser = async (email, password) => {
    setLoading(true);
    return await signInWithEmailAndPassword(auth, email, password);
  };

  //Auth State Change Controller
  useEffect(() => {
    setLoading(true);
    const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const email = currentUser.email;
        const name = currentUser?.displayName;
        axios
          .post("https://rbc-server.vercel.app/api/auth/create", {
            email,
            name,
            role: "user",
          })
          .then((res) => {
            if (res?.data) {
              localStorage.setItem("access_token", res?.data);
              setUser(currentUser);
              setLoading(false);
            }
          });
      } else {
        setUser(null);
        setLoading(false);
      }
      return () => unSubscribe();
    });
  }, []);
  //User LogOut
  const LogoutFirebase = () => {
    setLoading(true);
    signOut(auth)
      .then(() => {
        localStorage.removeItem("access_token");
        setUser(null);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const authInfo = {
    user,
    loading,
    handleUpdateUser,
    handleGLogin,
    handleRegistationFireBase,
    handleResetPassword,
    LogInFirebaseUser,
    LogoutFirebase,
  };
  //
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
