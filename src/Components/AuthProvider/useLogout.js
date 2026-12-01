"use client";
import { useCallback, useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "./AuthProvider";
import { confirmAction, notifyError, notifySuccess } from "../ui/feedback";

/** Asks "are you sure?", then signs out and returns to the home page. */
const useLogout = () => {
  const { LogoutFirebase } = useContext(AuthContext);
  const router = useRouter();
  return useCallback(async () => {
    const ok = await confirmAction({
      title: "লগ আউট করবেন?",
      text: "আবার প্রবেশ করতে ই-মেইল ও পাসওয়ার্ড লাগবে।",
      confirmText: "হ্যাঁ, লগ আউট",
      danger: false,
    });
    if (!ok) return;
    try {
      await LogoutFirebase();
      router.replace("/");
      notifySuccess("সফলভাবে লগ আউট হয়েছে");
    } catch (err) {
      notifyError(err, "লগ আউট করা যায়নি");
    }
  }, [LogoutFirebase, router]);
};

export default useLogout;
