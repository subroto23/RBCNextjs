"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { uploadImage } from "@/lib/api";
import { notifyError } from "../ui/feedback";

/* ------------------------------------------------------------------ */
/* Word-style rich text editor (contentEditable + a ribbon toolbar).   */
/* Same props as before: value, onChange, placeholder, height.         */
/* ------------------------------------------------------------------ */

const FONTS = [
  ["Kalpurush", "কালপুরুষ"],
  ["Hind Siliguri", "হিন্দ শিলিগুড়ি"],
  ["Noto Serif Bengali", "নোটো সেরিফ"],
  ["Arial", "Arial"],
  ["Times New Roman", "Times New Roman"],
];
const SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 40];
const BLOCKS = [
  ["p", "সাধারণ লেখা"],
  ["h1", "শিরোনাম ১"],
  ["h2", "শিরোনাম ২"],
  ["h3", "শিরোনাম ৩"],
  ["blockquote", "উদ্ধৃতি"],
];
const LINES = ["1", "1.3", "1.6", "1.8", "2"];
const BN = "০১২৩৪৫৬৭৮৯";
const bn = (v) => String(v).replace(/\d/g, (d) => BN[d]);

const I = ({ d, size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const ICONS = {
  undo: "M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",
  redo: "m15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3",
  bold: "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z",
  italic: "M10 5h8M6 19h8M14 5l-4 14",
  underline: "M7 4v7a5 5 0 0 0 10 0V4M5 20h14",
  strike: "M5 12h14M16 6.5A4 4 0 0 0 12 5c-2.5 0-4 1.3-4 3s1.4 2.6 4 3M8 17.5A4.5 4.5 0 0 0 12 19c2.7 0 4.5-1.3 4.5-3.2",
  left: "M4 6h16M4 10h10M4 14h16M4 18h10",
  center: "M4 6h16M7 10h10M4 14h16M7 18h10",
  right: "M4 6h16M10 10h10M4 14h16M10 18h10",
  justify: "M4 6h16M4 10h16M4 14h16M4 18h16",
  ul: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  ol: "M10 6h10M10 12h10M10 18h10M4 5h1v4M4 9h2M4 14.5a1 1 0 0 1 2 .5L4 18h2",
  outdent: "M21 6H11M21 12H11M21 18H11M7 8l-4 4 4 4",
  indent: "M21 6H11M21 12H11M21 18H11M3 8l4 4-4 4",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01",
  table: "M4 5h16v14H4zM4 10h16M4 15h16M10 5v14M15 5v14",
  hr: "M4 12h16",
  clear: "M4 7V5h12v2M10 5l-3 14M14 19H6M16 14l5 5M21 14l-5 5",
  code: "m16 18 6-6-6-6M8 6l-6 6 6 6",
  expand: "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7",
  shrink: "M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7",
};

const looksLikeHtml = (text) => /^\s*</.test(text) && /<\/?[a-z][\s\S]*>/i.test(text);
const normalize = (html) => (/^\s*(<p>(<br\s*\/?>)?<\/p>)?\s*$/i.test(html || "") ? "" : html);

const Btn = ({ title, onClick, active, children, disabled }) => (
  <button
    type="button"
    title={title}
    aria-label={title}
    aria-pressed={active || undefined}
    disabled={disabled}
    onMouseDown={(e) => e.preventDefault()} /* keep the text selection */
    onClick={onClick}
    className={`we-btn ${active ? "is-on" : ""}`}
  >
    {children}
  </button>
);

const RichTextEditor = ({ value, onChange, className = "", placeholder = "এখানে লিখুন…", height = 320 }) => {
  const ref = useRef(null);
  const saved = useRef(null);
  const [state, setState] = useState({});
  const [source, setSource] = useState(false);
  const [full, setFull] = useState(false);
  const [stats, setStats] = useState({ words: 0, chars: 0 });
  const [tablePop, setTablePop] = useState(false);
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const emit = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const text = el.innerText.replace(/\s+/g, " ").trim();
    setStats({ words: text ? text.split(" ").length : 0, chars: text.length });
    el.classList.toggle("is-empty", !text && !el.querySelector("img,table,hr"));
    onChange?.(normalize(el.innerHTML));
  }, [onChange]);

  // Load outside changes (initial value, form reset) without fighting the caret.
  useEffect(() => {
    const el = ref.current;
    if (!el || source) return;
    const next = value || "";
    if (normalize(el.innerHTML) !== next && document.activeElement !== el) {
      el.innerHTML = next;
      const text = el.innerText.replace(/\s+/g, " ").trim();
      setStats({ words: text ? text.split(" ").length : 0, chars: text.length });
      el.classList.toggle("is-empty", !text && !el.querySelector("img,table,hr"));
    }
  }, [value, source]);

  // Toolbar active states follow the caret.
  useEffect(() => {
    const onSel = () => {
      const el = ref.current;
      const sel = document.getSelection();
      if (!el || !sel?.rangeCount || !el.contains(sel.anchorNode)) return;
      saved.current = sel.getRangeAt(0).cloneRange();
      const q = (c) => {
        try {
          return document.queryCommandState(c);
        } catch {
          return false;
        }
      };
      let block = "p";
      try {
        block = (document.queryCommandValue("formatBlock") || "p").toLowerCase();
      } catch {}
      setState({
        bold: q("bold"),
        italic: q("italic"),
        underline: q("underline"),
        strike: q("strikeThrough"),
        left: q("justifyLeft"),
        center: q("justifyCenter"),
        right: q("justifyRight"),
        justify: q("justifyFull"),
        ul: q("insertUnorderedList"),
        ol: q("insertOrderedList"),
        block,
      });
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, []);

  const restore = () => {
    const el = ref.current;
    el?.focus();
    if (saved.current) {
      const sel = document.getSelection();
      sel.removeAllRanges();
      sel.addRange(saved.current);
    }
  };
  const exec = (cmd, arg = null) => {
    restore();
    document.execCommand("styleWithCSS", false, true);
    document.execCommand(cmd, false, arg);
    emit();
  };
  const insertHtml = (html) => {
    restore();
    document.execCommand("insertHTML", false, html);
    emit();
  };

  // Wrap the selection in a span with one CSS property (size, font, line height).
  const styleSelection = (prop, val) => {
    restore();
    const sel = document.getSelection();
    if (!sel?.rangeCount) return;
    if (prop === "lineHeight") {
      let node = sel.anchorNode;
      while (node && node !== ref.current && !(node.nodeType === 1 && /^(P|H1|H2|H3|LI|BLOCKQUOTE|DIV)$/.test(node.nodeName))) node = node.parentNode;
      if (node && node !== ref.current) node.style.lineHeight = val;
      else ref.current.style.lineHeight = val;
      emit();
      return;
    }
    document.execCommand("styleWithCSS", false, false);
    document.execCommand("fontSize", false, "7");
    ref.current.querySelectorAll('font[size="7"]').forEach((f) => {
      const span = document.createElement("span");
      span.style[prop] = val;
      span.innerHTML = f.innerHTML;
      f.replaceWith(span);
    });
    emit();
  };

  const addTable = () => {
    const r = Math.min(Math.max(+rows || 1, 1), 30);
    const c = Math.min(Math.max(+cols || 1, 1), 10);
    const cell = (tag) => `<${tag} style="border:1px solid #9aa3b5;padding:6px 10px;${tag === "th" ? "background:#eef0fb;" : ""}">&nbsp;</${tag}>`;
    const head = `<tr>${Array.from({ length: c }, () => cell("th")).join("")}</tr>`;
    const body = Array.from({ length: r - 1 }, () => `<tr>${Array.from({ length: c }, () => cell("td")).join("")}</tr>`).join("");
    insertHtml(`<table style="border-collapse:collapse;width:100%;margin:8px 0">${head}${body}</table><p><br></p>`);
    setTablePop(false);
  };

  // Row / column tools for the table under the caret.
  const tableOp = (op) => {
    const sel = document.getSelection();
    let cellEl = sel?.anchorNode;
    while (cellEl && cellEl !== ref.current && !/^(TD|TH)$/.test(cellEl.nodeName)) cellEl = cellEl.parentNode;
    if (!cellEl || cellEl === ref.current) return notifyError(null, "আগে টেবিলের কোনো ঘরে ক্লিক করুন");
    const row = cellEl.parentNode;
    const table = row.closest("table");
    const idx = [...row.children].indexOf(cellEl);
    if (op === "row") {
      const copy = row.cloneNode(true);
      copy.querySelectorAll("td,th").forEach((c) => (c.innerHTML = "&nbsp;"));
      row.after(copy);
    } else if (op === "col") {
      table.querySelectorAll("tr").forEach((tr) => {
        const ref0 = tr.children[idx];
        if (!ref0) return;
        const copy = ref0.cloneNode(false);
        copy.innerHTML = "&nbsp;";
        ref0.after(copy);
      });
    } else if (op === "delrow") {
      table.querySelectorAll("tr").length > 1 ? row.remove() : table.remove();
    } else if (op === "delcol") {
      table.querySelectorAll("tr").forEach((tr) => tr.children[idx]?.remove());
      if (!table.querySelector("td,th")) table.remove();
    }
    emit();
  };

  const pickImage = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return notifyError(null, "শুধু ছবি নির্বাচন করুন");
    setUploading(true);
    try {
      const { displayUrl } = await uploadImage(file);
      insertHtml(`<img src="${displayUrl}" alt="" style="max-width:100%;height:auto;display:block;margin:8px auto" />`);
    } catch (err) {
      notifyError(err, "ছবি আপলোড করা যায়নি");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const addLink = () => {
    const url = window.prompt("লিংক দিন (https://…)");
    if (url && /^(https?:\/\/|mailto:|tel:)/i.test(url.trim())) exec("createLink", url.trim());
  };

  const onPaste = (e) => {
    const cb = e.clipboardData;
    if (!cb || cb.types.includes("Files")) {
      const file = cb?.files?.[0];
      if (file?.type.startsWith("image/")) {
        e.preventDefault();
        pickImage(file);
      }
      return;
    }
    const plain = cb.getData("text/plain");
    if (!cb.types.includes("text/html") && looksLikeHtml(plain)) {
      e.preventDefault();
      insertHtml(plain);
    }
  };

  return (
    <div className={`we ${full ? "we-full" : ""} ${className}`}>
      <div className="we-ribbon" role="toolbar" aria-label="লেখার টুলবার">
        <div className="we-group">
          <Btn title="আগের অবস্থায় (Ctrl+Z)" onClick={() => exec("undo")} disabled={source}><I d={ICONS.undo} /></Btn>
          <Btn title="আবার করুন (Ctrl+Y)" onClick={() => exec("redo")} disabled={source}><I d={ICONS.redo} /></Btn>
        </div>
        <div className="we-group">
          <select className="we-select w-28" value={BLOCKS.some(([b]) => b === state.block) ? state.block : "p"} onChange={(e) => exec("formatBlock", e.target.value)} disabled={source} aria-label="লেখার ধরন">
            {BLOCKS.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
          <select className="we-select w-28" defaultValue="" onChange={(e) => e.target.value && styleSelection("fontFamily", `'${e.target.value}'`)} disabled={source} aria-label="ফন্ট">
            <option value="">ফন্ট</option>
            {FONTS.map(([v, l]) => (
              <option key={v} value={v} style={{ fontFamily: v }}>{l}</option>
            ))}
          </select>
          <select className="we-select w-16" defaultValue="" onChange={(e) => e.target.value && styleSelection("fontSize", `${e.target.value}px`)} disabled={source} aria-label="সাইজ">
            <option value="">সাইজ</option>
            {SIZES.map((s) => (
              <option key={s} value={s}>{bn(s)}</option>
            ))}
          </select>
        </div>
        <div className="we-group">
          <Btn title="মোটা (Ctrl+B)" active={state.bold} onClick={() => exec("bold")} disabled={source}><I d={ICONS.bold} /></Btn>
          <Btn title="বাঁকা (Ctrl+I)" active={state.italic} onClick={() => exec("italic")} disabled={source}><I d={ICONS.italic} /></Btn>
          <Btn title="নিচে দাগ (Ctrl+U)" active={state.underline} onClick={() => exec("underline")} disabled={source}><I d={ICONS.underline} /></Btn>
          <Btn title="কাটা দাগ" active={state.strike} onClick={() => exec("strikeThrough")} disabled={source}><I d={ICONS.strike} /></Btn>
          <label className="we-btn we-color" title="লেখার রং">
            <span className="font-bold">A</span>
            <input type="color" defaultValue="#c0392b" onMouseDown={() => restore()} onChange={(e) => exec("foreColor", e.target.value)} disabled={source} aria-label="লেখার রং" />
          </label>
          <label className="we-btn we-color we-hl" title="হাইলাইট">
            <span className="font-bold">H</span>
            <input type="color" defaultValue="#fff200" onChange={(e) => exec("hiliteColor", e.target.value)} disabled={source} aria-label="হাইলাইট" />
          </label>
          <Btn title="ফরম্যাট মুছুন" onClick={() => exec("removeFormat")} disabled={source}><I d={ICONS.clear} /></Btn>
        </div>
        <div className="we-group">
          <Btn title="বামে" active={state.left} onClick={() => exec("justifyLeft")} disabled={source}><I d={ICONS.left} /></Btn>
          <Btn title="মাঝে" active={state.center} onClick={() => exec("justifyCenter")} disabled={source}><I d={ICONS.center} /></Btn>
          <Btn title="ডানে" active={state.right} onClick={() => exec("justifyRight")} disabled={source}><I d={ICONS.right} /></Btn>
          <Btn title="দুই পাশে সমান" active={state.justify} onClick={() => exec("justifyFull")} disabled={source}><I d={ICONS.justify} /></Btn>
          <select className="we-select w-20" defaultValue="" onChange={(e) => e.target.value && styleSelection("lineHeight", e.target.value)} disabled={source} aria-label="লাইনের ফাঁক">
            <option value="">লাইন</option>
            {LINES.map((l) => (
              <option key={l} value={l}>{bn(l)}</option>
            ))}
          </select>
        </div>
        <div className="we-group">
          <Btn title="বুলেট তালিকা" active={state.ul} onClick={() => exec("insertUnorderedList")} disabled={source}><I d={ICONS.ul} /></Btn>
          <Btn title="নম্বর তালিকা" active={state.ol} onClick={() => exec("insertOrderedList")} disabled={source}><I d={ICONS.ol} /></Btn>
          <Btn title="বাইরে সরান" onClick={() => exec("outdent")} disabled={source}><I d={ICONS.outdent} /></Btn>
          <Btn title="ভেতরে সরান" onClick={() => exec("indent")} disabled={source}><I d={ICONS.indent} /></Btn>
        </div>
        <div className="we-group relative">
          <Btn title="লিংক" onClick={addLink} disabled={source}><I d={ICONS.link} /></Btn>
          <Btn title={uploading ? "আপলোড হচ্ছে…" : "ছবি"} onClick={() => fileRef.current?.click()} disabled={source || uploading}><I d={ICONS.image} /></Btn>
          <Btn title="টেবিল" active={tablePop} onClick={() => setTablePop((v) => !v)} disabled={source}><I d={ICONS.table} /></Btn>
          <Btn title="আড়াআড়ি দাগ" onClick={() => exec("insertHorizontalRule")} disabled={source}><I d={ICONS.hr} /></Btn>
          {tablePop && (
            <div className="we-pop">
              <p className="mb-2 text-sm font-semibold">টেবিল যোগ করুন</p>
              <div className="flex gap-2">
                <label className="!m-0 text-xs">সারি<input type="number" min="1" max="30" value={rows} onChange={(e) => setRows(e.target.value)} className="input-rbc mt-1 !py-1.5" /></label>
                <label className="!m-0 text-xs">কলাম<input type="number" min="1" max="10" value={cols} onChange={(e) => setCols(e.target.value)} className="input-rbc mt-1 !py-1.5" /></label>
              </div>
              <button type="button" onClick={addTable} className="btn-rbc mt-3 w-full !py-2">যোগ করুন</button>
              <div className="mt-3 grid grid-cols-2 gap-1 border-t border-[rgb(var(--line))] pt-3 text-xs">
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => tableOp("row")} className="we-mini">+ সারি</button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => tableOp("col")} className="we-mini">+ কলাম</button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => tableOp("delrow")} className="we-mini">− সারি</button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => tableOp("delcol")} className="we-mini">− কলাম</button>
              </div>
            </div>
          )}
        </div>
        <div className="we-group ml-auto">
          <Btn title={source ? "সাধারণ এডিটর" : "HTML কোড"} active={source} onClick={() => setSource((v) => !v)}><I d={ICONS.code} /></Btn>
          <Btn title={full ? "ছোট করুন" : "পূর্ণ স্ক্রিন"} onClick={() => setFull((v) => !v)}><I d={full ? ICONS.shrink : ICONS.expand} /></Btn>
        </div>
      </div>

      <div className="we-canvas">
        {source ? (
          <textarea className="we-source" style={{ minHeight: height }} value={value || ""} onChange={(e) => onChange?.(e.target.value)} spellCheck={false} aria-label="HTML কোড" />
        ) : (
          <div
            ref={ref}
            className="we-page rich-content is-empty"
            style={{ minHeight: height }}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            data-placeholder={placeholder}
            onInput={emit}
            onBlur={emit}
            onPaste={onPaste}
          />
        )}
      </div>

      <div className="we-status">
        <span>{bn(stats.words)} শব্দ · {bn(stats.chars)} অক্ষর</span>
        <span className="hidden sm:inline">Ctrl+B মোটা · Ctrl+I বাঁকা · Ctrl+U দাগ · ছবি পেস্ট করা যায়</span>
      </div>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => pickImage(e.target.files?.[0])} />
    </div>
  );
};

export default RichTextEditor;
