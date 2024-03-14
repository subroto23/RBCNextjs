"use client";
import { useEffect, useState } from "react";
import { getMessaging, getToken } from "firebase/messaging";
import firebaseApp from "../firebase/firebase";
import axios from "axios";
import * as React from "react";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";

const UseFcmToken = () => {
  const [token, setToken] = useState("");
  const { user } = React.useContext(AuthContext);
  const [notificationPermissionStatus, setNotificationPermissionStatus] =
    useState("");
  useEffect(() => {
    const retrieveToken = async () => {
      try {
        if (
          typeof window !== "undefined" &&
          user?.email &&
          "serviceWorker" in navigator
        ) {
          const messaging = getMessaging(firebaseApp);
          // Retrieve the notification permission status
          const permission = await Notification.requestPermission();
          setNotificationPermissionStatus(permission);

          // Check if permission is granted before retrieving the token
          if (permission === "granted") {
            await getToken(messaging, {
              vapidKey:
                "BHU9I07_5Qg1Sux6w9Bw-xYGIv1r4rF2FZ46ml1JX4-knnNfxp9ldJr2AythZ1aF4WBGDQwz9QaEoXmuwtl5Ruk",
            })
              .then(async (res) => {
                if (res) {
                  // Use the token as needed
                  await axios.post(
                    "https://rbc-server.vercel.app/api/v1/notification",
                    {
                      token: res,
                      email: user?.email,
                    }
                  );
                  setToken(res);
                }
              })
              .catch((err) => console.log("Not registered", err));
          }
        }
      } catch (error) {
        console.log("An error occurred while retrieving token:", error);
      }
    };

    retrieveToken();
  }, [user?.email]);

  return { fcmToken: token, notificationPermissionStatus };
};

export default UseFcmToken;
