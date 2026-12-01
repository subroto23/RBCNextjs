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

/** fetch() wrapper for code outside RTK Query. Adds the token and parses JSON. */
export const apiFetch = async (path, { method = "GET", body, headers = {}, retry = true } = {}) => {
  const token = getAccessToken();
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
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
    const error = new Error(data?.message || "অনুরোধটি সফল হয়নি");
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

export const uploadImage = async (fileOrDataUrl) => {
  const image = typeof fileOrDataUrl === "string" ? fileOrDataUrl : await fileToDataUrl(fileOrDataUrl);
  const data = await apiFetch("/api/v1/uploads/image", { method: "POST", body: { image } });
  return { url: data.url, displayUrl: data.displayUrl || data.url };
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
