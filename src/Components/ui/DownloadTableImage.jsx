"use client";
import { useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { apiFetch } from "@/lib/api";
import Icon from "../Icon/Icon";
import { notifyError, notifySuccess } from "./feedback";
import { SITE } from "@/config/site";

const BN = "০১২৩৪৫৬৭৮৯";
const bn = (v) => String(v).replace(/\d/g, (d) => BN[d]);
const TZ = "Asia/Dhaka";

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

// ---- Report image -------------------------------------------------------
// Drawn on a canvas at the highest resolution the browser allows for its
// size, so the PNG stays sharp when zoomed, however long the list is.

const C = {
  navy: "#1b2559",
  brand: "#3742fa",
  gold: "#e0a526",
  ink: "#1c1b2e",
  body: "#3d3b55",
  muted: "#6b6a80",
  line: "#e2e5f0",
  zebra: "#f7f8fc",
  tint: "#eef0ff",
  danger: "#c0392b",
};
const W = 1240; // logical width (A4 proportion at ~150 dpi)
const M = 36; // outer margin
const PAD = 64; // content margin
const ROW_H = 44;
const HEAD_H = 140;
const META_H = 44;
const SECTION_HEAD = 60;
const SECTION_GAP = 30;
const TITLE_H = 76; // title row incl. spacing
const FOOT_H = 128; // compact document-details strip + disclaimer
const MAX_SIDE = 32000; // canvas side limit (Chrome/Firefox ~32767)
const MAX_AREA = 120_000_000; // stay well under mobile Safari's canvas memory limit

const pickScale = (h) => Math.max(1, Math.min(3, MAX_SIDE / h, Math.sqrt(MAX_AREA / (W * h))));

const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
};

const renderReport = async ({ title, subtitle, sections, number, user, layout }) => {
  await document.fonts?.ready;
  const font = getComputedStyle(document.body).fontFamily || "sans-serif";
  const logo = await loadImage("/Logo.jpg");
  const now = new Date();
  const dateBn = now.toLocaleDateString("bn-BD", { timeZone: TZ, day: "numeric", month: "long", year: "numeric" });
  const timeBn = now.toLocaleTimeString("bn-BD", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
  const host = SITE.url.replace(/^https?:\/\//, "");

  const labelled = sections.some((sec) => sec.heading);
  // "columns": two sections side by side, so the image is about half as long.
  // "columns": sections are laid out two per row, so the image is about half as long.
  // A section may carry a `banner` ({ title, stats: [[label, value, color]] }) drawn
  // full width above the row it starts.
  const sideBySide = layout === "columns" && sections.length >= 2;
  const BANNER_H = 92;
  const sectionH = (sec) => (labelled ? SECTION_HEAD : 0) + ROW_H * (Math.max(sec.rows.length, 1) + 1 + (sec.totals ? 1 : 0)) + SECTION_GAP;
  const rowsOfSections = [];
  sections.forEach((sec, i) => {
    if (sideBySide && i % 2 === 1) rowsOfSections.at(-1).push({ sec, i });
    else rowsOfSections.push([{ sec, i }]);
  });
  const tablesH = rowsOfSections.reduce(
    (sum, row) => sum + (row[0].sec.banner ? BANNER_H : 0) + Math.max(...row.map(({ sec }) => sectionH(sec))),
    0,
  );
  const H = Math.ceil(M + HEAD_H + 4 + META_H + TITLE_H + tablesH + FOOT_H + 44 + M);
  const scale = pickScale(H);

  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(W * scale);
  canvas.height = Math.floor(H * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.textBaseline = "middle";
  ctx.imageSmoothingQuality = "high";
  const text = (str, x, y, { size = 16, weight = 400, color = C.ink, align = "left", family = font } = {}) => {
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(str, x, y);
  };

  // Page and frame
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = C.navy;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(M - 8, M - 8, W - (M - 8) * 2, H - (M - 8) * 2);
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 0.75;
  ctx.strokeRect(M - 4, M - 4, W - (M - 4) * 2, H - (M - 4) * 2);

  // Letterhead
  const hx = M;
  const hw = W - M * 2;
  let y = M;
  const grad = ctx.createLinearGradient(hx, 0, hx + hw, 0);
  grad.addColorStop(0, C.navy);
  grad.addColorStop(1, C.brand);
  ctx.fillStyle = grad;
  ctx.fillRect(hx, y, hw, HEAD_H);
  // logo on a white tile
  const ls = HEAD_H - 40;
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, hx + 24, y + 20, ls, ls, 14);
  ctx.fill();
  if (logo) {
    ctx.save();
    roundRect(ctx, hx + 28, y + 24, ls - 8, ls - 8, 10);
    ctx.clip();
    ctx.drawImage(logo, hx + 28, y + 24, ls - 8, ls - 8);
    ctx.restore();
  }
  const nx = hx + 24 + ls + 24;
  text("রূপসী বাংলা ক্লাব", nx, y + 44, { size: 34, weight: 700, color: "#fff" });
  text("RUPASHI BANGLA CLUB  ·  ESTD. 2015", nx, y + 84, { size: 15, weight: 600, color: "rgba(255,255,255,.85)", family: "Arial, sans-serif" });
  text("একটি সামাজিক উন্নয়নমূলক সংগঠন", nx, y + 110, { size: 15, color: "rgba(255,255,255,.75)" });
  const ax = hx + hw - 28;
  text("কাদিরদী, বোয়ালমারী, ফরিদপুর", ax, y + 44, { size: 17, color: "#fff", align: "right" });
  text("rupashi.bangla.club@gmail.com", ax, y + 76, { size: 15, color: "rgba(255,255,255,.85)", align: "right", family: "Arial, sans-serif" });
  text(host, ax, y + 104, { size: 15, color: "rgba(255,255,255,.85)", align: "right", family: "Arial, sans-serif" });
  y += HEAD_H;
  ctx.fillStyle = C.gold;
  ctx.fillRect(hx, y, hw, 4);
  y += 4;

  // Reference / date strip
  ctx.fillStyle = "#f4f6fd";
  ctx.fillRect(hx, y, hw, META_H);
  text(`স্মারক নং: ${number}`, hx + 28, y + META_H / 2, { size: 16, color: C.body });
  text(`তারিখ: ${dateBn}`, hx + hw - 28, y + META_H / 2, { size: 16, color: C.body, align: "right" });
  y += META_H;

  // Title row: title on the left, grand total as a pill on the right
  const inner0 = W - PAD * 2;
  y += 40;
  ctx.fillStyle = C.gold;
  ctx.fillRect(PAD, y - 16, 5, 32);
  text(title, PAD + 18, y, { size: 26, weight: 700, color: C.navy });
  if (subtitle) {
    ctx.font = `700 17px ${font}`;
    const sw = ctx.measureText(subtitle).width + 40;
    ctx.fillStyle = "#fdecea";
    roundRect(ctx, PAD + inner0 - sw, y - 19, sw, 38, 19);
    ctx.fill();
    text(subtitle, PAD + inner0 - sw / 2, y + 1, { size: 17, weight: 700, color: C.danger, align: "center" });
  }
  y += TITLE_H - 40;

  // Tables
  const inner = W - PAD * 2;
  const GUTTER = 28;
  let cols = [];
  let bx = PAD; // current table box
  let bw = inner;
  const fit = (str, max) => {
    let t = String(str ?? "");
    if (ctx.measureText(t).width <= max) return t;
    while (t.length > 1 && ctx.measureText(`${t}…`).width > max) t = t.slice(0, -1);
    return `${t}…`;
  };
  const cellX = (c) => (c.align === "right" ? c.x + c.w - 16 : c.align === "center" ? c.x + c.w / 2 : c.x + 16);
  const drawRow = (cells, { bold, fill, color, head } = {}) => {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(bx, y, bw, ROW_H);
    }
    ctx.font = `${bold ? 700 : 400} ${head ? 15 : sideBySide ? 15 : 16}px ${font}`;
    cols.forEach((c, i) => {
      ctx.fillStyle = head ? "#ffffff" : color || c.color || C.ink;
      ctx.textAlign = c.align || "left";
      ctx.fillText(fit(cells[i], c.w - 30), cellX(c), y + ROW_H / 2 + 1);
    });
    if (!head) {
      ctx.strokeStyle = C.line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx, y + ROW_H);
      ctx.lineTo(bx + bw, y + ROW_H);
      ctx.stroke();
    }
    y += ROW_H;
  };

  const drawBanner = ({ title: bt, stats = [] }) => {
    const top = y;
    const h = BANNER_H - 22;
    ctx.fillStyle = "#f4f6fd";
    roundRect(ctx, PAD, top, inner, h, 12);
    ctx.fill();
    ctx.fillStyle = C.navy;
    ctx.save();
    roundRect(ctx, PAD, top, inner, h, 12);
    ctx.clip();
    ctx.fillRect(PAD, top, 6, h);
    ctx.restore();
    text(bt, PAD + 24, top + h / 2, { size: 19, weight: 700, color: C.navy });
    // stats from the right edge: label above, value below
    const sw = 190;
    stats.forEach(([label, value, color], k) => {
      const cx = PAD + inner - 20 - (stats.length - 1 - k) * sw;
      if (k) {
        ctx.fillStyle = "#dfe3f1";
        ctx.fillRect(cx - sw + 14, top + 14, 1, h - 28);
      }
      text(label, cx, top + 24, { size: 13, color: C.muted, align: "right" });
      text(value, cx, top + 48, { size: 19, weight: 700, color: color || C.ink, align: "right" });
    });
    y = top + BANNER_H;
  };

  rowsOfSections.forEach((row) => {
    if (row[0].sec.banner) drawBanner(row[0].sec.banner);
    const startY = y;
    let bottom = y;
    row.forEach(({ sec, i: si }, k) => {
      if (sideBySide) {
        bw = (inner - GUTTER) / 2;
        bx = PAD + k * (bw + GUTTER);
        y = startY;
      }
      if (sec.heading) {
        ctx.fillStyle = C.brand;
        roundRect(ctx, bx, y + 8, 30, 30, 8);
        ctx.fill();
        text(bn(si + 1), bx + 15, y + 24, { size: 16, weight: 700, color: "#fff", align: "center" });
        text(sec.heading, bx + 44, y + 24, { size: sideBySide ? 19 : 21, weight: 700, color: C.navy });
        if (sec.note) text(sec.note, bx + bw, y + 24, { size: sideBySide ? 13 : 15, color: C.muted, align: "right" });
        y += SECTION_HEAD - 6;
      }
      const totalWeight = sec.columns.reduce((sum, c) => sum + (c.width || 1), 0);
      let x = bx;
      cols = sec.columns.map((c) => {
        const w = (bw * (c.width || 1)) / totalWeight;
        const col = { ...c, x, w };
        x += w;
        return col;
      });
      const top = y;
      ctx.save();
      roundRect(ctx, bx, top, bw, ROW_H * (Math.max(sec.rows.length, 1) + 1 + (sec.totals ? 1 : 0)), 10);
      ctx.clip();
      drawRow(cols.map((c) => c.label), { bold: true, fill: C.navy, head: true });
      if (!sec.rows.length) {
        text(sec.empty || "কোনো তথ্য নেই", bx + bw / 2, y + ROW_H / 2, { size: 16, color: C.muted, align: "center" });
        y += ROW_H;
      }
      sec.rows.forEach((r, i) => drawRow(r, { fill: i % 2 ? C.zebra : "#ffffff" }));
      if (sec.totals) drawRow(sec.totals, { bold: true, fill: C.tint, color: C.navy });
      ctx.restore();
      ctx.strokeStyle = "#cfd4e6";
      ctx.lineWidth = 1;
      roundRect(ctx, bx, top, bw, y - top, 10);
      ctx.stroke();
      y += SECTION_GAP;
      bottom = Math.max(bottom, y);
    });
    y = bottom;
  });

  // Document details: one slim strip (seal + facts), then the disclaimer
  const fx = PAD;
  const fw = inner;
  const stripH = 70;
  ctx.fillStyle = "#f6f7fc";
  roundRect(ctx, fx, y, fw, stripH, 10);
  ctx.fill();
  ctx.strokeStyle = "#dfe3f1";
  ctx.lineWidth = 1;
  ctx.stroke();
  // small round seal
  const sx = fx + 40;
  const sy = y + stripH / 2;
  ctx.strokeStyle = C.brand;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sx, sy, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(sx, sy, 19.5, 0, Math.PI * 2);
  ctx.stroke();
  text("AUTO", sx, sy - 5, { size: 9.5, weight: 700, color: C.brand, align: "center", family: "Arial, sans-serif" });
  text("SYSTEM", sx, sy + 7, { size: 8.5, weight: 700, color: C.brand, align: "center", family: "Arial, sans-serif" });
  // facts in four even columns: label above, value below
  const facts = [
    ["স্মারক নং", number],
    ["তৈরির সময়", `${dateBn}, ${timeBn}`],
    ["প্রস্তুতকারী", user?.name || user?.email || "—"],
    ["উৎস", host],
  ];
  const fx0 = fx + 84;
  const cw = (fw - 84 - 16) / facts.length;
  facts.forEach(([k, v], i) => {
    const cx = fx0 + i * cw;
    if (i) {
      ctx.fillStyle = "#dfe3f1";
      ctx.fillRect(cx - 12, y + 16, 1, stripH - 32);
    }
    text(k, cx, y + 24, { size: 12, color: C.muted });
    ctx.font = `600 14px ${font}`;
    text(fit(v, cw - 22), cx, y + 46, { size: 14, weight: 600, color: C.ink });
  });
  y += stripH + 22;
  text(
    "স্বয়ংক্রিয় সিস্টেমে প্রস্তুতকৃত — স্বাক্ষরের প্রয়োজন নেই। অনিচ্ছাকৃত কোনো ভুল-ত্রুটি থাকলে ক্ষমাসুন্দর দৃষ্টিতে দেখে ক্লাব কর্তৃপক্ষকে অবহিত করার বিনীত অনুরোধ রইল।",
    W / 2,
    y,
    { size: 13, color: C.muted, align: "center" },
  );

  // Motto band
  const by = H - M - 36;
  ctx.fillStyle = C.gold;
  ctx.fillRect(hx, by - 4, hw, 4);
  const g2 = ctx.createLinearGradient(hx, 0, hx + hw, 0);
  g2.addColorStop(0, C.navy);
  g2.addColorStop(1, C.brand);
  ctx.fillStyle = g2;
  ctx.fillRect(hx, by, hw, 36);
  text("“চলবো মোরা একসাথে, জয় করব মানবতাকে”", W / 2, by + 18, { size: 16, color: "#fff", align: "center" });

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
};

/**
 * Button that turns a table into an official-pad PNG, shows a preview and
 * offers download / share. Each report is also logged on the server.
 */
const DownloadTableImage = ({ title, subtitle, columns, rows, totals, sections, layout, fileName = "report", label = "ছবি হিসেবে ডাউনলোড" }) => {
  // Either one table (columns/rows/totals) or several labelled `sections`.
  const parts = sections?.length ? sections : [{ columns, rows: rows || [], totals }];
  const hasRows = parts.some((p) => p.rows.length);
  const { user } = useContext(AuthContext);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null); // { blob, url, name, size }
  const [zoom, setZoom] = useState(1);

  useEffect(() => () => result?.url && URL.revokeObjectURL(result.url), [result]);

  const make = async () => {
    setBusy(true);
    try {
      const d = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date()).replaceAll("-", "");
      const number = `আরবিসি/রিপোর্ট/${bn(d)}-${bn(Math.floor(1000 + Math.random() * 9000))}`;
      const who = { name: user?.displayName || "", email: user?.email || "" };
      const blob = await renderReport({ title, subtitle, sections: parts, number, user: who, layout });
      if (!blob) throw new Error("ছবি তৈরি করা যায়নি");
      const size = await createImageBitmap(blob).then((b) => ({ w: b.width, h: b.height })).catch(() => null);
      setZoom(1);
      setResult({ blob, url: URL.createObjectURL(blob), name: `${fileName}-${d}.png`, size });
      // Keep a text copy of the report on the server (does not block the download).
      apiFetch("/api/v1/documents", {
        method: "POST",
        body: {
          type: "report",
          number,
          title,
          summary: subtitle || "",
          data:
            parts.length === 1
              ? { columns: parts[0].columns.map((c) => c.label), rows: parts[0].rows, totals: parts[0].totals || null }
              : { sections: parts.map((p) => ({ heading: p.heading || "", columns: p.columns.map((c) => c.label), rows: p.rows, totals: p.totals || null })) },
        },
      }).catch(() => {});
    } catch (err) {
      notifyError(err, "ছবি তৈরি করা যায়নি");
    } finally {
      setBusy(false);
    }
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = result.url;
    a.download = result.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const file = result ? new File([result.blob], result.name, { type: "image/png" }) : null;
  const canShare = typeof navigator !== "undefined" && file && navigator.canShare?.({ files: [file] });
  const share = async () => {
    try {
      await navigator.share({ files: [file], title, text: `${title} — রূপসী বাংলা ক্লাব` });
    } catch (err) {
      if (err?.name !== "AbortError") notifyError(err, "শেয়ার করা যায়নি");
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": result.blob })]);
      notifySuccess("ছবি কপি হয়েছে — যেকোনো চ্যাটে পেস্ট করুন");
    } catch {
      notifyError(null, "এই ব্রাউজারে কপি করা যায় না, ডাউনলোড করে শেয়ার করুন");
    }
  };

  return (
    <>
      <button type="button" onClick={make} disabled={busy || !hasRows} className="btn-soft disabled:opacity-50">
        <Icon name="download" size={16} /> {busy ? "তৈরি হচ্ছে…" : label}
      </button>
      {result &&
        createPortal(
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="রিপোর্টের প্রিভিউ">
          <div className={`surface-card flex max-h-[94vh] w-full flex-col overflow-hidden transition-[max-width] ${zoom > 1 ? "max-w-6xl" : "max-w-3xl"}`}>
            <div className="flex items-center justify-between border-b border-[rgb(var(--line))] px-5 py-3">
              <div>
                <p className="card-title">রিপোর্ট প্রস্তুত</p>
                {result.size && <p className="text-xs text-muted">{bn(result.size.w)} × {bn(result.size.h)} পিক্সেল · উচ্চ রেজোলিউশন</p>}
              </div>
              <div className="ml-auto mr-2 flex items-center gap-1 rounded-xl border border-[rgb(var(--line))] p-1">
                <button type="button" className="btn-icon !h-8 !w-8" onClick={() => setZoom((z) => Math.max(1, z - 0.5))} disabled={zoom <= 1} aria-label="ছোট করুন">−</button>
                <span className="w-12 text-center text-xs tabular-nums">{bn(Math.round(zoom * 100))}%</span>
                <button type="button" className="btn-icon !h-8 !w-8" onClick={() => setZoom((z) => Math.min(4, z + 0.5))} disabled={zoom >= 4} aria-label="বড় করুন">+</button>
              </div>
              <button type="button" onClick={() => setResult(null)} className="btn-icon" aria-label="বন্ধ করুন">
                <Icon name="close" />
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-[rgb(var(--ink)/0.05)] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={result.url}
                alt={title}
                style={{ width: `${zoom * 100}%`, maxWidth: "none" }}
                onClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                className={`mx-auto rounded shadow-md ${zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"}`}
              />
            </div>
            <div className="flex flex-wrap justify-end gap-2 border-t border-[rgb(var(--line))] px-5 py-3">
              <button type="button" onClick={copy} className="btn-soft">
                কপি
              </button>
              {canShare && (
                <button type="button" onClick={share} className="btn-soft">
                  <Icon name="link" size={16} /> শেয়ার
                </button>
              )}
              <button type="button" onClick={download} className="btn-rbc">
                <Icon name="download" size={16} /> ডাউনলোড
              </button>
            </div>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
};

export default DownloadTableImage;
