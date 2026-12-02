import { auth } from "@/Components/Config/FirebaseConfig";

import { API_URL } from "./apiUrl";

export { API_URL };

const TOKEN_KEY = "access_token";

export const getAccessToken = () => {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setAccessToken = (token) => {
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage blocked: the session just won't survive a reload */
  }
};

let pendingExchange = null;

/**
 * Trades the signed-in Firebase user's ID token for an API access token.
 * Concurrent callers share one request.
 */
export const exchangeFirebaseToken = async ({ forceRefresh = false } = {}) => {
  const firebaseUser = auth.currentUser;
  if (!firebaseUser) {
    setAccessToken(null);
    return null;
  }
  if (!pendingExchange) {
    pendingExchange = (async () => {
      const idToken = await firebaseUser.getIdToken(forceRefresh);
      const res = await fetch(`${API_URL}/api/auth/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({ name: firebaseUser.displayName || "" }),
      });
      if (!res.ok) throw new Error(`Login exchange failed (${res.status})`);
      const token = await res.text();
      setAccessToken(token);
      return token;
    })().finally(() => {
      pendingExchange = null;
    });
  }
  return pendingExchange;
};

const STATUS_MESSAGES = {
  401: "আবার লগইন করুন",
  403: "এই কাজের অনুমতি আপনার নেই",
  404: "তথ্যটি পাওয়া যায়নি",
  413: "ফাইলটি অনেক বড়, ছোট ফাইল দিন",
  429: "অনেকবার চেষ্টা হয়েছে, এক মিনিট পর আবার চেষ্টা করুন",
};

/** fetch() wrapper for code outside RTK Query. Adds the token and parses JSON. */
export const apiFetch = async (path, { method = "GET", body, headers = {}, retry = true } = {}) => {
  const token = getAccessToken();
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    // The browser hides the reason (offline, server down, or a request the
    // host rejected before it reached the API, e.g. a too-large upload).
    const error = new Error("সার্ভারের সাথে সংযোগ করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।");
    error.status = 0;
    throw error;
  }
  if (res.status === 401 && retry && auth.currentUser) {
    await exchangeFirebaseToken({ forceRefresh: true });
    return apiFetch(path, { method, body, headers, retry: false });
  }
  const text = await res.text();
  let data = text;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    /* plain-text response */
  }
  if (!res.ok) {
    const error = new Error((data && typeof data === "object" && data.message) || STATUS_MESSAGES[res.status] || (res.status >= 500 ? "সার্ভারে সমস্যা হয়েছে, একটু পরে আবার চেষ্টা করুন" : "অনুরোধটি সফল হয়নি"));
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
};

/** Reads a File as a data URL and uploads it through the server proxy. */
export const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

// Vercel accepts at most 4.5 MB per request, and base64 adds a third, so images
// are resized/compressed in the browser to stay well under that.
const MAX_DATA_URL = 2_800_000; // characters (~2 MB of image)
const MAX_SIDE = 1920;

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("ছবিটি খোলা যায়নি। JPG, PNG বা WEBP ছবি দিন।"));
    img.src = src;
  });

/** Returns a data URL small enough to upload (JPEG, longest side ≤ 1920 px). */
export const compressImage = async (fileOrDataUrl) => {
  const isFile = typeof fileOrDataUrl !== "string";
  if (isFile && !/^image\//.test(fileOrDataUrl.type || "")) throw new Error("শুধু ছবি (JPG, PNG, WEBP) দেওয়া যাবে");
  const original = isFile ? await fileToDataUrl(fileOrDataUrl) : fileOrDataUrl;
  // Animated GIFs would lose their animation on a canvas: keep them if small enough.
  if (/^data:image\/gif/.test(original)) {
    if (original.length > MAX_DATA_URL) throw new Error("GIF ছবিটি অনেক বড় (২ MB এর কম দিন)");
    return original;
  }
  const img = await loadImage(original);
  const fits = original.length <= MAX_DATA_URL && Math.max(img.naturalWidth, img.naturalHeight) <= MAX_SIDE;
  if (fits) return original;

  let scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  let quality = 0.86;
  for (let attempt = 0; attempt < 8; attempt++) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; // transparent PNG areas become white, not black
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const out = canvas.toDataURL("image/jpeg", quality);
    if (out.length <= MAX_DATA_URL) return out;
    if (quality > 0.6) quality -= 0.1;
    else scale *= 0.8;
  }
  throw new Error("ছবিটি অনেক বড়, ছোট ছবি দিন");
};

// imgbb key for uploading straight from the browser (public by design: it is
// sent with every upload). Without it, or if imgbb refuses, the API stores it.
const IMGBB_KEY = (process.env.NEXT_PUBLIC_IMGBB_API_KEY || "").trim();

/** Uploads straight to imgbb from the browser; returns null if it did not work. */
const uploadToImgbb = async (dataUrl) => {
  if (!IMGBB_KEY) return null;
  try {
    const form = new FormData();
    form.append("key", IMGBB_KEY);
    form.append("image", dataUrl.replace(/^data:image\/[a-z+]+;base64,/, ""));
    const res = await fetch("https://api.imgbb.com/1/upload", { method: "POST", body: form });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.data?.url) return { url: data.data.url, displayUrl: data.data.display_url || data.data.url };
    console.warn("[upload] imgbb:", data?.error?.message || res.status, "— using the server instead");
  } catch (error) {
    console.warn("[upload] imgbb unreachable:", error?.message, "— using the server instead");
  }
  return null;
};

// Upload steps: 1) shrink in the browser, 2) send straight to imgbb,
// 3) if that fails, upload through the API (kept in the database).
// ---- Don't upload the same picture twice -------------------------------
// A picture is identified by the SHA-256 of its original bytes. Uploaded
// pictures are remembered in localStorage, and an upload already in progress
// is shared, so the same image always gets its existing link back.
const UPLOAD_CACHE_KEY = "rbc-uploaded-images";
const UPLOAD_CACHE_MAX = 300;
const inFlight = new Map();

const sha256 = async (fileOrDataUrl) => {
  const bytes =
    typeof fileOrDataUrl === "string" ? new TextEncoder().encode(fileOrDataUrl) : new Uint8Array(await fileOrDataUrl.arrayBuffer());
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

const readUploadCache = () => {
  try {
    return JSON.parse(localStorage.getItem(UPLOAD_CACHE_KEY) || "{}");
  } catch {
    return {};
  }
};
const rememberUpload = (hash, result) => {
  try {
    const cache = readUploadCache();
    cache[hash] = { ...result, at: Date.now() };
    // Keep only the newest entries.
    const entries = Object.entries(cache).sort((a, b) => b[1].at - a[1].at).slice(0, UPLOAD_CACHE_MAX);
    localStorage.setItem(UPLOAD_CACHE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    /* storage full or blocked: dedupe still works for uploads in progress */
  }
};

const doUpload = async (fileOrDataUrl) => {
  const image = await compressImage(fileOrDataUrl);
  const direct = await uploadToImgbb(image);
  if (direct) return direct;
  const data = await apiFetch("/api/v1/uploads/image", { method: "POST", body: { image } });
  if (!data?.url) throw new Error("ছবি আপলোড হয়নি, আবার চেষ্টা করুন");
  return { url: data.url, displayUrl: data.displayUrl || data.url };
};

/**
 * Upload an image and get its URL (only the URL is saved with posts/banners).
 * The same picture is never uploaded twice: an earlier link is reused.
 */
export const uploadImage = async (fileOrDataUrl) => {
  let hash = null;
  try {
    hash = await sha256(fileOrDataUrl);
  } catch {
    /* very old browser without crypto.subtle: just upload */
  }
  if (hash) {
    const known = readUploadCache()[hash];
    if (known?.url) return { url: known.url, displayUrl: known.displayUrl || known.url, reused: true };
    if (inFlight.has(hash)) return inFlight.get(hash);
  }
  const job = doUpload(fileOrDataUrl).then((result) => {
    if (hash) rememberUpload(hash, result);
    return result;
  });
  if (!hash) return job;
  inFlight.set(hash, job);
  try {
    return await job;
  } finally {
    inFlight.delete(hash);
  }
};

export const errorMessage = (error, fallback = "কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন") =>
  error?.data?.message || error?.message || fallback;

/** Downloads a protected file (sends the access token) and saves it in the browser. */
export const downloadFile = async (path, fileName) => {
  const send = () => fetch(`${API_URL}${path}`, { headers: getAccessToken() ? { Authorization: `Bearer ${getAccessToken()}` } : {} });
  let res = await send();
  if (res.status === 401 && auth.currentUser) {
    await exchangeFirebaseToken({ forceRefresh: true });
    res = await send();
  }
  if (!res.ok) {
    const error = new Error(res.status === 403 ? "এই ফাইলটি ডাউনলোডের অনুমতি আপনার নেই" : "ফাইলটি ডাউনলোড করা যায়নি");
    error.status = res.status;
    throw error;
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
};
