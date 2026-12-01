"use client";
import { createContext, useCallback, useEffect, useMemo, useState } from "react";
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
import { exchangeFirebaseToken, setAccessToken } from "@/lib/api";
import { resetApiCaches } from "@/redux/store";
import { resetRequestFailures } from "@/redux/baseQuery";

export const AuthContext = createContext(null);

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [sessionError, setSessionError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setAccessToken(null);
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        await exchangeFirebaseToken();
        setSessionError(null);
      } catch (error) {
        console.error(error);
        setSessionError("সার্ভারের সাথে সংযোগ করা যায়নি। কিছুক্ষণ পরে আবার চেষ্টা করুন।");
      }
      // A different account signed in: forget request failures of the old one.
      try {
        if (sessionStorage.getItem("rbc-uid") !== currentUser.uid) {
          sessionStorage.setItem("rbc-uid", currentUser.uid);
          resetRequestFailures();
        }
      } catch {
        /* storage unavailable */
      }
      resetApiCaches();
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleRegistationFireBase = useCallback((email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password).finally(() => setLoading(false));
  }, []);

  const handleUpdateUser = useCallback(async (name, photoUrl) => {
    await updateProfile(auth.currentUser, { displayName: name, photoURL: photoUrl });
    // Refresh the server session so the new name is stored.
    await exchangeFirebaseToken({ forceRefresh: true }).catch(() => {});
    setUser({ ...auth.currentUser });
  }, []);

  const handleGLogin = useCallback(() => signInWithPopup(auth, googleProvider), []);

  const handleResetPassword = useCallback((email) => sendPasswordResetEmail(auth, email), []);

  const LogInFirebaseUser = useCallback(
    (email, password) => signInWithEmailAndPassword(auth, email, password),
    [],
  );

  const LogoutFirebase = useCallback(async () => {
    await signOut(auth);
    setAccessToken(null);
    resetApiCaches();
    setUser(null);
  }, []);

  const authInfo = useMemo(
    () => ({
      user,
      loading,
      sessionError,
      handleUpdateUser,
      handleGLogin,
      handleRegistationFireBase,
      handleResetPassword,
      LogInFirebaseUser,
      LogoutFirebase,
    }),
    [user, loading, sessionError, handleUpdateUser, handleGLogin, handleRegistationFireBase, handleResetPassword, LogInFirebaseUser, LogoutFirebase],
  );

  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
