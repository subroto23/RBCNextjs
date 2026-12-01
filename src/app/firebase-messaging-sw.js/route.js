import { FIREBASE_CONFIG } from "@/config/site";

// Served at /firebase-messaging-sw.js. Generated so the service worker uses
// the same Firebase config from .env as the rest of the app.
export const dynamic = "force-static";

const TEMPLATE = `importScripts("https://www.gstatic.com/firebasejs/8.2.1/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.2.1/firebase-messaging.js");

const firebaseConfig = __CONFIG__;

// eslint-disable-next-line no-undef
firebase.initializeApp(firebaseConfig);
// eslint-disable-next-line no-undef
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    "[firebase-messaging-sw.js] Received background message ",
    payload
  );
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon || "./Logo.jpg",
    image: payload.notification.image || "./Logo.jpg",
    click_action:
      payload.notification.click_action || "https://rbcweb.vercel.app",
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
`;

export function GET() {
  return new Response(TEMPLATE.replace("__CONFIG__", JSON.stringify(FIREBASE_CONFIG)), {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Service-Worker-Allowed": "/",
    },
  });
}
