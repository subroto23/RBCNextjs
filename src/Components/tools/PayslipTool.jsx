"use client";
import { useEffect, useRef, useState } from "react";
import { Lato, Noto_Sans_Bengali } from "next/font/google";
import isAdmin from "@/middleware/isAdmin";
import PageHeader from "../ui/PageHeader";
import Icon from "../Icon/Icon";
import EmptyState from "../ui/EmptyState";
import Combobox from "../ui/Combobox";
import { notifyError, notifySuccess } from "../ui/feedback";
import { ScaledPage } from "./NoticeTool";
import { BN_MONTHS, TZ, bn, bnLongDate, downloadBlob, nodeToPng, printNode, saveDocument, shareBlob, todayIso } from "./toolkit";

/* Money receipt ("টাকার রশিদ"), converted from the rbcpayslip tool.
   Calculations follow the original: monthly dues are counted from the
   paid-up-to month to the current month at ৳50 per month. */

const PER_MONTH = 50;
const ORG = "রূপসী বাংলা ক্লাব";
const PAYERS = [
  ["চন্দন দাস", "সভাপতি"],
  ["মনোজ দাস", "সাধারণ-সম্পাদক"],
  ["মিলন দাস", "সহ-সভাপতি"],
  ["রনোজ দাস", "উপদেষ্টা"],
  ["সমীর দাস", "কার্যনির্বাহী সদস্য"],
  ["সুজয় দাস", "কার্যনির্বাহী সদস্য"],
  ["রঞ্জন দাস", "কার্যনির্বাহী সদস্য"],
  ["বিলাস দাস", "কার্যনির্বাহী সদস্য"],
  ["গৌরঙ্গ রায়", "কার্যনির্বাহী সদস্য"],
  ["তন্ময় দাস", "ধর্মীয়-সম্পাদক"],
  ["সিদ্ধার্থ দাস", "কার্যনির্বাহী সদস্য"],
  ["উজ্জ্বল দাস", "কার্যনির্বাহী সদস্য"],
  ["সৌরভ দাস", "অর্থ-সম্পাদক"],
  ["সুব্রত দাস", "প্রচার-সম্পাদক"],
  ["দীপ্ত দাস", "কার্যনির্বাহী সদস্য"],
  ["সিমান্ত সরকার", "সদস্য"],
  ["সজীব দাস", "সদস্য"],
  ["প্রান্ত দাস", "সদস্য"],
  ["অনিক দাস", "সদস্য"],
  ["বাঁধন দাস", "সদস্য"],
  ["শ্রাবণ দাস", "সদস্য"],
];
const RECEIVERS = [
  { name: "সৌরভ দাস", role: "অর্থ-সম্পাদক", sig: "/tools/pay-sig-sourov.png", method: "cash" },
  { name: "সুব্রত দাস", role: "প্রচার-সম্পাদক", sig: "/tools/pay-sig-subroto.png", method: "mobile" },
  { name: "গৌরঙ্গ রায়", role: "কার্যনির্বাহী সদস্য", sig: null, method: "cash" },
  { name: "সিমান্ত সরকার", role: "সদস্য", sig: "/tools/pay-sig-semanto.png", method: "cash" },
];
const SOURCES = [
  ["monthly", "মাসিক চাঁদা"],
  ["saraswati", "সরস্বতী পুজার প্রণামী"],
  ["durga", "দূর্গা পুজার প্রণামী"],
  ["kali", "কালী পুজার প্রণামী"],
  ["saraswatiExtra", "সরস্বতী পূজা অতিরিক্ত অর্থ"],
  ["durgaExtra", "দূর্গাপূজা অতিরিক্ত অর্থ"],
  ["kaliExtra", "কালী পুজার অতিরিক্ত অর্থ"],
  ["bastuExtra", "বাস্তপুজা অতিরিক্ত অর্থ"],
  ["chaitraExtra", "চৈত্র পূজা অতিরিক্ত অর্থ"],
  ["land", "জমি লিজ বাবদ"],
  ["admission", "সদস্য ভর্তি ফর্ম"],
];
const METHODS = [
  ["cash", "নগদ গ্রহণ"],
  ["mobile", "মোবাইল ব্যাংকিং"],
  ["bank", "ব্যাংকের মাধ্যমে"],
];
const thisYear = Number(new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric" }).format(new Date()));
const thisMonth = Number(new Intl.DateTimeFormat("en-CA", { timeZone: TZ, month: "numeric" }).format(new Date()));
const YEARS = Array.from({ length: thisYear - 2020 + 4 }, (_, i) => 2020 + i);
const DEFAULT_NOTE = "দয়া করে প্রতি মাসের ৫ তারিখের মধ্যে মাসিক চাঁদা প্রদান করুন।";
const taka = (n) => `${bn(Number(n || 0).toLocaleString("en-IN"))} ৳`;

/** One receipt row, computed exactly like the original tool. */
const buildRow = (f) => {
  const label = f.label?.trim() || SOURCES.find(([k]) => k === f.source)?.[1] || "";
  const note = f.note?.trim() || "";
  const amount = Number(f.amount) || 0;
  if (f.source === "monthly") {
    const toYear = Number(f.toYear);
    const toMonth = Number(f.toMonth);
    const months = 12 * (thisYear - toYear) - toMonth + thisMonth;
    const due = months * PER_MONTH;
    const status = due < 0 ? `মাসিক চাঁদা ${-due / PER_MONTH} মাস অগ্রীম প্রদান` : due === 0 ? "মাসিক চাঁদা সম্পূর্ণ পরিশোধ" : `মাসিক চাঁদা ${due / PER_MONTH} মাস বকেয়া`;
    return {
      label,
      period: `${RC_MONTHS[Number(f.fromMonth) - 1]} ${f.fromYear} থেকে ${RC_MONTHS[toMonth - 1]} ${toYear} পর্যন্ত`,
      paid: amount,
      due,
      status,
      note,
    };
  }
  const due = (Number(f.total) || 0) - amount;
  const status = due > 0 ? "দ্রুত মন্দির উন্নায়নের বকেয়া প্রদান করুন" : due === 0 ? "পরিশোধ" : `মন্দির উন্নায়নের অনুদান হিসাবে ${-due} টাকা জমা হয়েছে`;
  return { label, period: String(f.year), paid: amount, due, status, note };
};

// Same fonts as the original receipt: Lato for Latin text and digits, Noto for Bangla.
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato", display: "swap" });
const notoBn = Noto_Sans_Bengali({ subsets: ["bengali"], weight: ["400", "700"], variable: "--font-noto-bn", display: "swap" });

const RC_MONTHS = ["জানুয়ারী", "ফেব্রয়ারী", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const RC_DAYS = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
/** "2 , ডিসেম্বর 2026 , বুধবার" — the original receipt's date format. */
const rcDate = (iso) => {
  const [y, m, d] = String(iso || todayIso()).split("-").map(Number);
  return `${d} , ${RC_MONTHS[m - 1]} ${y} , ${RC_DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}`;
};

/** The receipt itself — markup and styles follow the original rbcpayslip page. */
export const Receipt = ({ refEl, invoice, date, payer, receiver, rows, methods, customMethods = [], payNote = "", note }) => {
  const totalPaid = rows.reduce((s, r) => s + (Number(r.paid) || 0), 0);
  const totalDue = rows.reduce((s, r) => s + Math.max(Number(r.due) || 0, 0), 0);
  const status = rows.at(-1)?.status || "";
  const unpaid = rows.some((r) => Number(r.due) > 0);
  return (
    <div ref={refEl} className={`receipt ${lato.variable} ${notoBn.variable}`}>
      <div className="rc-wrap">
        <span className="rc-motto">&quot; ঈশ্বর সর্বশক্তিমান &quot;</span>
        <div className="rc-row2">
          <div className="rc-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Logo.jpg" alt="" />
            <div>
              <p className="title">রূপসী বাংলা ক্লাব</p>
              <p className="sub">কাদিরদী,বোয়ালমারী,ফরিদপুর</p>
            </div>
          </div>
          <div className="rc-inv">
            <p className="invoice">টাকার রশিদ</p>
            <p>
              <span className="bold">#নং</span> <span>{invoice}</span>
            </p>
            <p>{rcDate(date)}</p>
          </div>
        </div>
        <div className="rc-row2">
          <div>
            <p className="bold">প্রদানকারীর নামঃ</p>
            <p className="rc-name">{payer?.[0] || ""}</p>
            <p>
              {payer ? (
                <>
                  {payer[1]} <br /> রূপসী বাংলা ক্লাব <br /> কাদিরদী,বোয়ালমারী,ফরিদপুর
                </>
              ) : (
                "........."
              )}
            </p>
          </div>
          <p className="rc-status">{status}</p>
        </div>
        <table className="rc-table">
          <thead>
            <tr>
              <th className="des">অর্থের বিবারণ</th>
              <th className="yr">বছর</th>
              <th className="amt">জমা টাকা</th>
              <th className="amt">বকেয়া টাকা</th>
            </tr>
          </thead>
          <tbody>
            {(rows.length ? rows : [{ label: "", period: "", paid: "", due: "" }]).map((r, i) => (
              <tr key={i}>
                <td className="des">
                  {r.label}
                  {r.note && <span className="rc-rownote">{r.note}</span>}
                </td>
                <td className="yr">{r.period}</td>
                <td className="amt">{r.paid}</td>
                <td className="amt">{r.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="rc-paywrap">
          <div className="rc-paymethod">
            <p className="bold">পরিশোধের মাধ্যম</p>
            {METHODS.map(([k, l]) => (
              <label key={k}>
                <input type="checkbox" checked={methods.includes(k)} readOnly />
                {l}
              </label>
            ))}
            {customMethods.filter(Boolean).map((l) => (
              <label key={l}>
                <input type="checkbox" checked readOnly />
                {l}
              </label>
            ))}
            {payNote?.trim() && <p className="rc-paynote">{payNote}</p>}
          </div>
          <div className="rc-totals">
            <div>
              <span className="lbl">মোট প্রদানঃ</span>
              <span className="paid">{totalPaid}</span>
            </div>
            <div>
              <span className="lbl">মোট বকেয়াঃ</span>
              <span className="due">{totalDue}</span>
            </div>
          </div>
        </div>
        <div className="rc-sign">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="stamp" src={unpaid ? "/tools/unpaid.png" : "/tools/paid.png"} alt={unpaid ? "UNPAID" : "PAID"} />
          <div className="who">
            <div style={{ minHeight: 70, display: "flex", alignItems: "flex-end" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {receiver?.sig && <img src={receiver.sig} alt="" width={200} />}
            </div>
            <p className="ttl">গ্রহণকারীর স্বাক্ষর</p>
            <p className="nm">{receiver?.name || ""}</p>
            <span>{receiver?.role || ""}</span>
          </div>
        </div>
        <hr className="rc-hr" />
        <div className="rc-foot">
          <p className="tc">নোটিশঃ</p>
          <p className="msg">
            {note?.trim() ? (
              note
            ) : (
              <>
                **** ধন্যবাদ! ****
                <br />
                <span>{DEFAULT_NOTE}</span>
              </>
            )}
          </p>
          <p className="bar">bkash Number: 01765777445 | | Email: rupashi.bangla.club@gmail.com | | KrishiBank No: 0817-0311123239 (kadirdi Branch)</p>
          <p className="bar2">Another Email: support@rbcweb.site | | info@rbcweb.site | | subroto@rbcweb.site</p>
        </div>
      </div>
    </div>
  );
};

const blankRow = () => ({ source: "", label: "", note: "", fromMonth: "1", fromYear: String(thisYear), toMonth: String(thisMonth), toYear: String(thisYear), year: String(thisYear), total: "", amount: "" });

/**
 * The receipt form + live preview.
 * initial = { payer: { name, role }, receiverName, rows: [draft…] } pre-fills it
 * (used by the monthly-subscription form); embedded drops the page chrome.
 */
export const PayslipEditor = ({ initial = {}, embedded = false }) => {
  // Payer / receiver are free text with suggestions: pick from the list or type any name.
  const [payer, setPayerState] = useState(() => ({
    name: initial.payer?.name || "",
    role: initial.payer?.role || PAYERS.find(([n]) => n === initial.payer?.name)?.[1] || "",
  }));
  const [receiver, setReceiverState] = useState(() => {
    const r = RECEIVERS.find((x) => x.name === initial.receiverName);
    return r ? { ...r } : { name: initial.receiverName || "", role: "", sig: null };
  });
  const [methods, setMethods] = useState(() => [RECEIVERS.find((r) => r.name === initial.receiverName)?.method || "cash"]);
  const [customMethod, setCustomMethod] = useState("");
  const [payNote, setPayNote] = useState("");
  const [draft, setDraft] = useState(blankRow);
  const [rows, setRows] = useState(() => (initial.rows || []).map(buildRow));
  const [note, setNote] = useState("");
  const [invoice, setInvoice] = useState(0);
  const [busy, setBusy] = useState("");
  const ref = useRef(null);
  const date = todayIso();

  useEffect(() => setInvoice(Math.floor(Math.random() * 10_000_000) + 1), []);

  const payerOptions = PAYERS.map(([n, r]) => ({ value: n, label: n, hint: r }));
  const receiverOptions = RECEIVERS.map((r) => ({ value: r.name, label: r.name, hint: r.role }));
  const sourceOptions = SOURCES.map(([k, l]) => ({ value: k, label: l }));
  const customMethods = customMethod.split(",").map((m) => m.trim()).filter(Boolean);

  const choosePayer = (name, opt) => setPayerState((p) => ({ name, role: opt ? opt.hint : p.role }));
  const chooseReceiver = (name, opt) => {
    const known = opt ? RECEIVERS.find((r) => r.name === opt.value) : null;
    if (known) {
      setReceiverState({ ...known });
      // Same rule as the original: Subroto receives by mobile banking, others in cash.
      setMethods([known.method]);
    } else setReceiverState((r) => ({ name, role: r.sig ? "" : r.role, sig: null }));
  };
  const payerArr = payer.name.trim() ? [payer.name.trim(), payer.role.trim() || "সদস্য"] : null;
  const receiverObj = receiver.name.trim() ? { ...receiver, name: receiver.name.trim() } : null;

  const addRow = () => {
    if (!draft.source && !draft.label?.trim()) return notifyError(null, "অর্থের ধরন নির্বাচন করুন বা লিখুন");
    if (!(Number(draft.amount) > 0)) return notifyError(null, "প্রদানকৃত অর্থের পরিমাণ লিখুন");
    if (draft.source !== "monthly" && draft.total === "") return notifyError(null, "বর্তমান মোট পাওনা অর্থের পরিমাণ লিখুন");
    setRows((r) => [...r, buildRow(draft)]);
    setDraft((d) => ({ ...blankRow(), source: d.source, label: d.label }));
  };

  const ready = () => {
    if (!payerArr) return notifyError(null, "অর্থ প্রদানকারীর নাম নির্বাচন করুন বা লিখুন"), false;
    if (!receiverObj) return notifyError(null, "অর্থ গ্রহণকারীর নাম নির্বাচন করুন বা লিখুন"), false;
    if (!methods.length && !customMethods.length) return notifyError(null, "পরিশোধের মাধ্যম নির্বাচন করুন"), false;
    if (!rows.length) return notifyError(null, "অন্তত একটি অর্থের উৎস যোগ করুন"), false;
    return true;
  };

  const record = () => {
    const totalPaid = rows.reduce((s, r) => s + r.paid, 0);
    const totalDue = rows.reduce((s, r) => s + Math.max(r.due, 0), 0);
    return saveDocument({
      type: "payslip",
      number: String(invoice),
      title: `টাকার রশিদ — ${payerArr[0]}`,
      summary: `মোট প্রদান ${totalPaid} টাকা, মোট বকেয়া ${totalDue} টাকা · গ্রহণকারী ${receiverObj.name}`,
      data: {
        date,
        payer: { name: payerArr[0], role: payerArr[1] },
        receiver: { name: receiverObj.name, role: receiverObj.role },
        methods: [...methods.map((m) => METHODS.find(([k]) => k === m)?.[1]), ...customMethods],
        payNote: payNote.trim(),
        rows,
        totalPaid,
        totalDue,
        note: note.trim() || DEFAULT_NOTE,
      },
    }).catch(() => notifyError(null, "রশিদ তৈরি হয়েছে, কিন্তু সার্ভারে সংরক্ষণ করা যায়নি"));
  };

  const exportImage = async (mode) => {
    if (!ready()) return;
    setBusy("তৈরি হচ্ছে…");
    try {
      const blob = await nodeToPng(ref.current);
      if (!blob) throw new Error("ছবি তৈরি করা যায়নি");
      const name = `receipt-${invoice}.png`;
      if (mode === "share") {
        if (!(await shareBlob(blob, name, "টাকার রশিদ"))) downloadBlob(blob, name);
      } else downloadBlob(blob, name);
      await record();
      notifySuccess("রশিদ তৈরি ও সংরক্ষণ হয়েছে");
      setInvoice(Math.floor(Math.random() * 10_000_000) + 1);
    } catch (err) {
      notifyError(err, "ছবি তৈরি করা যায়নি");
    } finally {
      setBusy("");
    }
  };

  const monthly = draft.source === "monthly";
  const hasSource = Boolean(draft.source || draft.label?.trim());
  const sel = (key) => ({ value: draft[key], onChange: (e) => setDraft((d) => ({ ...d, [key]: e.target.value })), className: "input-rbc" });

  const actions = (
          <>
            <button type="button" onClick={() => ready() && (printNode(ref.current), record())} disabled={Boolean(busy)} className="btn-soft">
              প্রিন্ট / PDF
            </button>
            <button type="button" onClick={() => exportImage("share")} disabled={Boolean(busy)} className="btn-soft">
              <Icon name="link" size={16} /> শেয়ার
            </button>
            <button type="button" onClick={() => exportImage("download")} disabled={Boolean(busy)} className="btn-rbc">
              <Icon name="download" size={16} /> {busy || "ছবি ডাউনলোড"}
            </button>
          </>
  );

  return (
    <div className={embedded ? "" : "page-shell"}>
      {embedded ? (
        <div className="mb-4 flex flex-wrap justify-end gap-2">{actions}</div>
      ) : (
        <PageHeader title="টাকার রশিদ" subtitle="সদস্যের প্রদানকৃত অর্থের রশিদ তৈরি করুন" actions={actions} />
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-5">
          <section className="surface-card grid gap-4 p-5 sm:grid-cols-2">
            <h2 className="card-title sm:col-span-2">প্রদানকারী ও গ্রহণকারী</h2>
            <div className="field">
              <span className="field-label">প্রদানকারীর নাম</span>
              <Combobox value={payer.name} onChange={choosePayer} options={payerOptions} placeholder="নাম খুঁজুন বা লিখুন" />
              <input value={payer.role} onChange={(e) => setPayerState((p) => ({ ...p, role: e.target.value }))} className="input-rbc mt-2" placeholder="পদবি (যেমন: সদস্য)" />
            </div>
            <div className="field">
              <span className="field-label">গ্রহণকারীর নাম</span>
              <Combobox value={receiver.name} onChange={chooseReceiver} options={receiverOptions} placeholder="নাম খুঁজুন বা লিখুন" />
              <input
                value={receiver.role}
                onChange={(e) => setReceiverState((r) => ({ ...r, role: e.target.value }))}
                className="input-rbc mt-2"
                placeholder="পদবি (যেমন: অর্থ-সম্পাদক)"
              />
              {receiverObj && !receiver.sig && <span className="mt-1 text-xs text-muted">এই নামের সংরক্ষিত স্বাক্ষর নেই — রশিদে স্বাক্ষরের ঘর ফাঁকা থাকবে।</span>}
            </div>
            <div className="field sm:col-span-2">
              <span className="field-label">পরিশোধের মাধ্যম</span>
              <div className="flex flex-wrap gap-2">
                {METHODS.map(([k, l]) => (
                  <label key={k} className={`!m-0 flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm ${methods.includes(k) ? "border-[rgb(var(--brand))] bg-[rgb(var(--brand)/0.06)]" : "border-[rgb(var(--line))]"}`}>
                    <input type="checkbox" checked={methods.includes(k)} onChange={(e) => setMethods((m) => (e.target.checked ? [...m, k] : m.filter((x) => x !== k)))} className="h-4 w-4 accent-[rgb(var(--brand))]" />
                    {l}
                  </label>
                ))}
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <input value={customMethod} onChange={(e) => setCustomMethod(e.target.value)} className="input-rbc" placeholder="অন্য মাধ্যম (যেমন: বিকাশ, নগদ, চেক)" />
                <input value={payNote} onChange={(e) => setPayNote(e.target.value)} className="input-rbc" placeholder="নোট (যেমন: TrxID / চেক নং)" />
              </div>
              <span className="mt-1 text-xs text-muted">একাধিক মাধ্যম কমা দিয়ে লিখুন। নোট রশিদের ছবিতে মাধ্যমের নিচে দেখাবে।</span>
            </div>
          </section>

          <section className="surface-card space-y-4 p-5">
            <h2 className="card-title">অর্থের উৎস</h2>
            <div className="field">
              <span className="field-label">অর্থের ধরন</span>
              <Combobox
                value={draft.label ?? ""}
                onChange={(text, opt) => {
                  // Typing a known name exactly counts as picking it.
                  const match = opt || sourceOptions.find((o) => o.label === text.trim());
                  setDraft((d) => ({ ...d, label: text, source: match ? match.value : text.trim() ? "custom" : "" }));
                }}
                options={sourceOptions}
                placeholder="ধরন খুঁজুন বা নতুন লিখুন"
              />
            </div>
            {hasSource && (
              <div className="grid gap-4 rounded-xl bg-[rgb(var(--ink)/0.04)] p-4 sm:grid-cols-2">
                {monthly ? (
                  <>
                    <label className="field">
                      <span className="field-label">শুরুর মাস</span>
                      <select {...sel("fromMonth")}>{BN_MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select>
                    </label>
                    <label className="field">
                      <span className="field-label">শুরুর সাল</span>
                      <select {...sel("fromYear")}>{YEARS.map((y) => <option key={y} value={y}>{bn(y)}</option>)}</select>
                    </label>
                    <label className="field">
                      <span className="field-label">শেষ মাস</span>
                      <select {...sel("toMonth")}>{BN_MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select>
                    </label>
                    <label className="field">
                      <span className="field-label">শেষ মাসের সাল</span>
                      <select {...sel("toYear")}>{YEARS.map((y) => <option key={y} value={y}>{bn(y)}</option>)}</select>
                    </label>
                  </>
                ) : (
                  <>
                    <label className="field">
                      <span className="field-label">বছর</span>
                      <select {...sel("year")}>{YEARS.map((y) => <option key={y} value={y}>{bn(y)}</option>)}</select>
                    </label>
                    <label className="field">
                      <span className="field-label">বর্তমান মোট পাওনা</span>
                      <input type="number" min="0" inputMode="numeric" placeholder="টাকা" {...sel("total")} />
                    </label>
                  </>
                )}
                <label className="field sm:col-span-2">
                  <span className="field-label">প্রদানকৃত অর্থ</span>
                  <input type="number" min="0" inputMode="numeric" placeholder="টাকা" {...sel("amount")} />
                </label>
                <label className="field sm:col-span-2">
                  <span className="field-label">নোট (ঐচ্ছিক — রশিদে এই সারির নিচে দেখাবে)</span>
                  <input type="text" placeholder="যেমন: আংশিক পরিশোধ, বাকি পরের মাসে" {...sel("note")} />
                </label>
                <button type="button" onClick={addRow} className="btn-rbc sm:col-span-2">
                  <Icon name="plus" size={16} /> রশিদে যোগ করুন
                </button>
              </div>
            )}
            {rows.length > 0 ? (
              <ul className="divide-y divide-[rgb(var(--line))] rounded-xl border border-[rgb(var(--line))]">
                {rows.map((r, i) => (
                  <li key={i} className="flex items-center gap-3 px-3 py-2 text-sm">
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{r.label}</span>
                      <span className="block truncate text-xs text-muted">{r.period} · জমা {bn(r.paid)} · বকেয়া {bn(r.due)}{r.note ? ` · ${r.note}` : ""}</span>
                    </span>
                    <button type="button" onClick={() => setRows((x) => x.filter((_, j) => j !== i))} className="btn-icon text-[rgb(var(--danger))]" aria-label="মুছুন">
                      <Icon name="trash" size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="এখনো কোনো উৎস যোগ করা হয়নি" text="একাধিক উৎস থাকলে একে একে যোগ করুন।" />
            )}
          </section>

          <section className="surface-card p-5">
            <label className="field">
              <span className="field-label">মন্তব্য (রশিদের নোটিশে দেখাবে)</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="input-rbc" placeholder={DEFAULT_NOTE} />
            </label>
          </section>
        </div>

        <div className="min-w-0 xl:sticky xl:top-28 xl:self-start">
          <p className="mb-2 text-sm font-semibold text-muted">প্রিভিউ</p>
          <ScaledPage width={800} height={1130}>
            <Receipt
              refEl={ref}
              invoice={invoice}
              date={date}
              payer={payerArr}
              receiver={receiverObj}
              rows={rows}
              methods={methods}
              customMethods={customMethods}
              payNote={payNote}
              note={note}
            />
          </ScaledPage>
        </div>
      </div>
    </div>
  );
};

const PayslipTool = () => <PayslipEditor />;

export default isAdmin(PayslipTool);
