// Single place for every value that differs between environments.
// Everything here comes from .env (NEXT_PUBLIC_* values are visible in the
// browser, so never put a real secret in them). Defaults keep the live site
// working when a value is missing.
import { API_URL } from "@/lib/apiUrl";

const env = (value, fallback = "") => (typeof value === "string" && value.trim() ? value.trim() : fallback);
const stripSlash = (url) => url.replace(/\/+$/, "");

export { API_URL };

export const SITE = {
  url: stripSlash(env(process.env.NEXT_PUBLIC_SITE_URL, "https://rbcweb.site")),
  name: env(process.env.NEXT_PUBLIC_SITE_NAME, "রূপসী বাংলা ক্লাব"),
  title: env(process.env.NEXT_PUBLIC_SITE_TITLE, "রূপসী বাংলা ক্লাব || একটি সামাজিক উন্নায়নমূলক ক্লাব"),
  description: env(
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
    "ফরিদপুর জেলার বোয়ালমারী উপজেলার কাদিরদী দাসপাড়া গ্রাম সম্পর্কিত তথ্য সমৃদ্ধ সাইট",
  ),
  keywords: env(process.env.NEXT_PUBLIC_SITE_KEYWORDS, "রূপসী বাংলা ক্লাব, কাদিরদী, বোয়ালমারী, ফরিদপুর, RBC")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean),
  ogImage: env(process.env.NEXT_PUBLIC_OG_IMAGE, "https://i.ibb.co/Chvqw18/RBC-Logo.jpg"),
  icon: env(process.env.NEXT_PUBLIC_SITE_ICON, "https://i.ibb.co/Chvqw18/RBC-Logo.jpg"),
  locale: env(process.env.NEXT_PUBLIC_SITE_LOCALE, "bn_BD"),
  gaId: env(process.env.NEXT_PUBLIC_GA_ID, "G-9XTJBR9PPG"),
  appDownloadUrl: env(
    process.env.NEXT_PUBLIC_APP_DOWNLOAD_URL,
    "https://apars.b-cdn.net/dp/00abcefghijklmnopqrstuvwx/rbc-app-v8a.apk",
  ),
};

/** Absolute URL on this site, e.g. siteUrl("/post/view/1"). */
export const siteUrl = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;

// Firebase web config is public by design (protected by Firebase rules and
// authorised domains), but it still lives in .env so it can be swapped.
export const FIREBASE_CONFIG = {
  apiKey: env(process.env.NEXT_PUBLIC_FIREBASE_API_KEY, "AIzaSyDgSimiKHIr3JgBsjk2im35mGdlcy0nkIw"),
  authDomain: env(process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, "rbcimage-aed61.firebaseapp.com"),
  projectId: env(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID, "rbcimage-aed61"),
  storageBucket: env(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET, "rbcimage-aed61.appspot.com"),
  messagingSenderId: env(process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID, "919632471361"),
  appId: env(process.env.NEXT_PUBLIC_FIREBASE_APP_ID, "1:919632471361:web:073148106860020273edc0"),
  measurementId: env(process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID, "G-LE1ZDQYLQT"),
};

export const FIREBASE_VAPID_KEY = env(
  process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
  "BHU9I07_5Qg1Sux6w9Bw-xYGIv1r4rF2FZ46ml1JX4-knnNfxp9ldJr2AythZ1aF4WBGDQwz9QaEoXmuwtl5Ruk",
);

// The club in one Bangla sentence (used for the site description).
export const CLUB_BN = "রূপসী বাংলা ক্লাব — ২০১৫ সালে প্রতিষ্ঠিত একটি সামাজিক উন্নয়নমূলক সংগঠন; শিক্ষা, স্বাস্থ্য ও মানবিক সেবায় কাজ করে (কাদিরদী, বোয়ালমারী, ফরিদপুর)।";

// English names and phrases people type into Google. Always added to the
// Bangla metadata (not overridable by .env), so the site is found in both.
export const SEO_EN = {
  name: "Rupashi Bangla Club",
  alternateNames: ["Rupashi Bangla Club", "Ruposhi Bangla Club", "Rupasi Bangla Club", "Rupashi Bangla Club Kadirdi", "RBC Kadirdi", "RBC Boalmari"],
  place: "Kadirdi, Boalmari, Faridpur, Bangladesh",
  description:
    "Rupashi Bangla Club (RBC) is a social welfare club founded in 2015 in Kadirdi, Boalmari, Faridpur, Bangladesh, working for education, health and people in need.",
  keywords: [
    "Rupashi Bangla Club",
    "Ruposhi Bangla Club",
    "RBC Kadirdi",
    "Kadirdi",
    "Kadirdi Daspara",
    "Boalmari",
    "Faridpur",
    "social welfare club Bangladesh",
    "Boalmari club",
    "Faridpur social organization",
  ],
};
