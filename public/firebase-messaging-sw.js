importScripts("https://www.gstatic.com/firebasejs/8.2.1/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.2.1/firebase-messaging.js");

const firebaseConfig = {
  apiKey: "AIzaSyDgSimiKHIr3JgBsjk2im35mGdlcy0nkIw",
  authDomain: "rbcimage-aed61.firebaseapp.com",
  projectId: "rbcimage-aed61",
  storageBucket: "rbcimage-aed61.appspot.com",
  messagingSenderId: "919632471361",
  appId: "1:919632471361:web:073148106860020273edc0",
  measurementId: "G-LE1ZDQYLQT",
};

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
