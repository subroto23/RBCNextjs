// Safe to import from server components (no browser-only code here).
// Normalises common typos ("http:localhost:5000", "localhost:5000") so the
// browser never treats the API address as a relative path.
const normalize = (raw) => {
  let url = (raw || "https://rbc-server.vercel.app").trim();
  url = url.replace(/^(https?):\/*/i, "$1://");
  if (!/^https?:\/\//i.test(url)) {
    url = (/^(localhost|127\.|\[::1\])/i.test(url) ? "http://" : "https://") + url;
  }
  return url.replace(/\/+$/, "");
};

export const API_URL = normalize(process.env.NEXT_PUBLIC_API_URL);
