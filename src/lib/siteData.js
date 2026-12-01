// Server-side data for public pages. Every helper returns safe defaults on
// failure, so a slow or broken API never turns the page into an error screen.
import { API_URL } from "./apiUrl";

// Pages are served statically. Each fetch is cached under tags; the backend
// calls /api/revalidate when content changes, which clears just those tags so
// the change shows at once. The hourly revalidate is only a safety net.
export const FALLBACK_REVALIDATE = 3600;

const getJson = async (path, tags = []) => {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: FALLBACK_REVALIDATE, tags } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
};

const byNewest = (a, b) => new Date(b?.date || b?.createdAt || 0) - new Date(a?.date || a?.createdAt || 0);

export const getNews = async () => {
  const data = await getJson("/api/news/view", ["news"]);
  const list = data?.payload?.allNews;
  return Array.isArray(list) ? [...list].filter((n) => n?._id).sort(byNewest) : [];
};

export const getNewsById = async (id) => {
  const data = await getJson(`/api/news/${encodeURIComponent(id)}`, ["news", `post:${id}`]);
  return data?.payload?.newsDetails || null;
};

export const getBanners = async () => {
  const data = await getJson("/api/v1/banners", ["banners"]);
  const list = Array.isArray(data) ? data : data?.payload || data?.data;
  return Array.isArray(list) ? list.filter((b) => b?.url) : [];
};

/** Events from today onwards, soonest first. */
export const getUpcomingEvents = async () => {
  const data = await getJson("/events", ["events"]);
  const list = data?.payload?.event;
  if (!Array.isArray(list)) return [];
  const today = todayDhaka();
  return list
    .filter((e) => typeof e?.date === "string" && e.date.slice(0, 10) >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
};

/** Plain text from stored HTML, for excerpts and meta descriptions. */
export const toPlainText = (html = "", max = 160) => {
  const text = String(html || "")
    .replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
};

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const bnNum = (value) => String(value).replace(/\d/g, (d) => BN_DIGITS[d]);

const BN_MONTHS_SHORT = ["জানু", "ফেব্রু", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];
const BN_MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];

const TZ = "Asia/Dhaka";
/** Today as YYYY-MM-DD in Bangladesh time (servers run in UTC). */
export const todayDhaka = () => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/** "১২ অক্টোবর ২০২৬". Plain YYYY-MM-DD values are taken as calendar dates. */
export const bnDate = (value) => {
  if (!value) return "";
  const raw = String(value);
  let y, m, d;
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    [y, m, d] = raw.split("-").map(Number);
  } else {
    const dt = new Date(raw);
    if (Number.isNaN(dt.getTime())) return "";
    [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(dt).split("-").map(Number);
  }
  return `${bnNum(d)} ${BN_MONTHS[m - 1]} ${bnNum(y)}`;
};

/** Whole days from today (Bangladesh) to a YYYY-MM-DD date. */
export const daysUntil = (value) => {
  const toUtc = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
  return Math.round((toUtc(String(value).slice(0, 10)) - toUtc(todayDhaka())) / 86400000);
};

/** Day number and short month name for a YYYY-MM-DD date. */
export const dayParts = (value) => {
  const s = String(value).slice(0, 10);
  const m = +s.slice(5, 7);
  return { day: bnNum(+s.slice(8, 10)), month: BN_MONTHS_SHORT[m - 1] || "", monthLong: BN_MONTHS[m - 1] || "", year: bnNum(+s.slice(0, 4)), key: s.slice(0, 7) };
};
