"use client";
import { apiFetch } from "@/lib/api";

const BN = "০১২৩৪৫৬৭৮৯";
export const bn = (v) => String(v ?? "").replace(/\d/g, (d) => BN[d]);
export const TZ = "Asia/Dhaka";

export const BN_MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const BN_DAYS = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];

/** "২ ডিসেম্বর ২০২৬, বুধবার" for a YYYY-MM-DD string (or today). */
export const bnLongDate = (iso) => {
  const s = iso || new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
  const [y, m, d] = s.split("-").map(Number);
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return `${bn(d)} ${BN_MONTHS[m - 1]} ${bn(y)}, ${BN_DAYS[day]}`;
};
export const todayIso = () => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());

/** Renders a DOM node (at its real size) to a PNG blob. Bangla shaping is kept. */
export const nodeToPng = async (node) => {
  const { toBlob } = await import("html-to-image");
  await document.fonts?.ready;
  const opts = { pixelRatio: 2, cacheBust: true, backgroundColor: "#ffffff", width: node.offsetWidth, height: node.offsetHeight, style: { transform: "none", margin: "0" } };
  // The first pass warms up fonts and images in some browsers; the second is reliable.
  await toBlob(node, opts).catch(() => null);
  return toBlob(node, opts);
};

export const downloadBlob = (blob, name) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
};

/** Opens the system share sheet with the image (mobile); returns false if unsupported. */
export const shareBlob = async (blob, name, title) => {
  const file = new File([blob], name, { type: "image/png" });
  if (!navigator.canShare?.({ files: [file] })) return false;
  try {
    await navigator.share({ files: [file], title, text: `${title} — রূপসী বাংলা ক্লাব` });
  } catch (err) {
    if (err?.name !== "AbortError") throw err;
  }
  return true;
};

/** Stores a text copy of a generated document on the server (admin only). */
export const saveDocument = (doc) => apiFetch("/api/v1/documents", { method: "POST", body: doc });

/** Plain text of an HTML string, for summaries. */
export const htmlText = (html = "", max = 300) => {
  const t = String(html).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max)}…` : t;
};

/** Prints just this node (A4), e.g. to save as PDF from the print dialog. */
export const printNode = (node) => {
  const root = document.createElement("div");
  root.className = "print-root";
  root.style.display = "none";
  root.appendChild(node.cloneNode(true));
  document.body.appendChild(root);
  document.body.classList.add("printing-doc");
  const done = () => {
    document.body.classList.remove("printing-doc");
    root.remove();
    window.removeEventListener("afterprint", done);
  };
  window.addEventListener("afterprint", done);
  setTimeout(() => window.print(), 50);
};
