import { FIREBASE_CONFIG, SITE } from "@/config/site";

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
  const n = payload.notification || {};
  const link = (payload.fcmOptions && payload.fcmOptions.link) || n.click_action || (payload.data && payload.data.link) || "__SITE__";
  self.registration.showNotification(n.title || "রূপসী বাংলা ক্লাব", {
    body: n.body || "",
    icon: n.icon || "/icons/icon-192.png",
    badge: "/icons/icon-192.png",
    image: n.image || undefined,
    data: { link },
  });
});

// Tapping a notification opens the site (or focuses it if already open).
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.link) || "__SITE__";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) if (c.url.startsWith("__SITE__") && "focus" in c) return c.navigate(target).then((w) => (w || c).focus());
      return clients.openWindow(target);
    }),
  );
});
`;

export function GET() {
  return new Response(TEMPLATE.replace("__CONFIG__", JSON.stringify(FIREBASE_CONFIG)).replaceAll("__SITE__", SITE.url), {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Service-Worker-Allowed": "/",
    },
  });
}
