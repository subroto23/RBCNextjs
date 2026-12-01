"use client";
import { FIREBASE_VAPID_KEY } from "@/config/site";
import { useEffect, useState } from "react";
import { getMessaging, getToken } from "firebase/messaging";
import firebaseApp from "../firebase/firebase";
import axios from "axios";
import { API_URL } from "@/lib/apiUrl";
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
              vapidKey: FIREBASE_VAPID_KEY,
            })
              .then(async (res) => {
                if (res) {
                  // Use the token as needed
                  await axios.post(
                    `${API_URL}/api/v1/notification`,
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
