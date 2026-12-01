"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import isAdmin from "@/middleware/isAdmin";
import { apiFetch } from "@/lib/api";
import PageHeader from "../ui/PageHeader";
import PageSkeleton from "../ui/PageSkeleton";
import EmptyState from "../ui/EmptyState";
import Icon from "../Icon/Icon";
import { confirmAction, notifyError, notifySuccess } from "../ui/feedback";
import { LetterPad, ScaledPage } from "./NoticeTool";
import { Receipt } from "./PayslipTool";
import { TZ, bn, downloadBlob, nodeToPng } from "./toolkit";

const TYPES = [
  ["", "সব", "list"],
  ["notice", "নোটিশ", "pen"],
  ["payslip", "টাকার রশিদ", "wallet"],
  ["report", "রিপোর্ট", "ledger"],
];
const TYPE_LABEL = { notice: "নোটিশ", payslip: "টাকার রশিদ", report: "রিপোর্ট" };
const TYPE_CHIP = { notice: "chip-brand", payslip: "chip-success", report: "chip-accent" };
const METHOD_KEYS = { "নগদ গ্রহণ": "cash", "মোবাইল ব্যাংকিং": "mobile", "ব্যাংকের মাধ্যমে": "bank" };
const SIGS = { "সৌরভ দাস": "/tools/pay-sig-sourov.png", "সুব্রত দাস": "/tools/pay-sig-subroto.png", "সিমান্ত সরকার": "/tools/pay-sig-semanto.png" };
const SIGN_IMGS = { "মনোজ দাস": "/tools/sig-monoj.png", "চন্দন দাস": "/tools/sig-chandon.png", "সুব্রত দাস": "/tools/sig-subroto.png" };

const when = (v) => (v ? new Date(v).toLocaleString("bn-BD", { timeZone: TZ, day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" }) : "");

const Field = ({ label, children }) => (
  <div>
    <dt className="text-xs text-muted">{label}</dt>
    <dd className="font-semibold">{children || "—"}</dd>
  </div>
);

/** Full record in a modal; notices and receipts are rebuilt from the saved text. */
const DocumentView = ({ id, onClose, onDeleted }) => {
  const [doc, setDoc] = useState(null);
  const [error, setError] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    apiFetch(`/api/v1/documents/${id}`)
      .then((r) => setDoc(r?.payload || null))
      .catch(setError);
  }, [id]);

  const again = async () => {
    try {
      const blob = await nodeToPng(ref.current);
      downloadBlob(blob, `${doc.type}-${doc.number || doc._id}.png`);
    } catch (err) {
      notifyError(err, "ছবি তৈরি করা যায়নি");
    }
  };
  const remove = async () => {
    if (!(await confirmAction({ title: "ডকুমেন্টের রেকর্ড মুছবেন?", text: "শুধু সংরক্ষিত তথ্য মুছে যাবে।", confirmText: "হ্যাঁ, মুছুন" }))) return;
    try {
      await apiFetch(`/api/v1/documents/${id}`, { method: "DELETE" });
      notifySuccess("মুছে ফেলা হয়েছে");
      onDeleted();
    } catch (err) {
      notifyError(err);
    }
  };

  const d = doc?.data || {};
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true">
      <div className="surface-card flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-[rgb(var(--line))] px-5 py-3">
          <p className="card-title truncate">{doc?.title || "ডকুমেন্ট"}</p>
          <button type="button" onClick={onClose} className="btn-icon" aria-label="বন্ধ করুন">
            <Icon name="close" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-5">
          {error ? (
            <EmptyState title="ডকুমেন্টটি লোড করা যায়নি" />
          ) : !doc ? (
            <PageSkeleton />
          ) : (
            <div className="space-y-6">
              <dl className="grid gap-4 rounded-2xl bg-[rgb(var(--ink)/0.04)] p-4 sm:grid-cols-2 lg:grid-cols-4">
                <Field label="ধরন">{TYPE_LABEL[doc.type]}</Field>
                <Field label="নম্বর">{doc.number}</Field>
                <Field label="তৈরির সময়">{when(doc.createdAt)}</Field>
                <Field label="তৈরি করেছেন">
                  {doc.createdBy?.name}
                  <span className="block break-all text-xs font-normal text-muted">{doc.createdBy?.email}</span>
                </Field>
              </dl>

              {doc.type === "notice" && (
                <ScaledPage width={794} height={1123}>
                  <LetterPad padRef={ref} number={doc.number} date={d.date} html={doc.html} signers={(d.signers || []).map((s, i) => ({ id: i, ...s, img: SIGN_IMGS[s.name] || null }))} />
                </ScaledPage>
              )}
              {doc.type === "payslip" && (
                <ScaledPage width={800} height={1130}>
                  <Receipt
                    refEl={ref}
                    invoice={doc.number}
                    date={d.date}
                    payer={d.payer ? [d.payer.name, d.payer.role] : null}
                    receiver={d.receiver ? { ...d.receiver, sig: SIGS[d.receiver.name] || null } : null}
                    rows={Array.isArray(d.rows) ? d.rows : []}
                    methods={(d.methods || []).map((m) => METHOD_KEYS[m]).filter(Boolean)}
                    customMethods={(d.methods || []).filter((m) => m && !METHOD_KEYS[m])}
                    payNote={d.payNote || ""}
                    note={d.note}
                  />
                </ScaledPage>
              )}
              {doc.type === "report" &&
                (Array.isArray(d.sections) ? d.sections : Array.isArray(d.rows) ? [d] : []).map((sec, si) => (
                  <div key={si} className="space-y-2">
                    {sec.heading && <h3 className="text-sm font-bold">{sec.heading}</h3>}
                    <div className="overflow-x-auto rounded-2xl border border-[rgb(var(--line))]">
                      <table className="table-rbc table-stack">
                        <thead>
                          <tr>{(sec.columns || []).map((c) => <th key={c}>{c}</th>)}</tr>
                        </thead>
                        <tbody>
                          {(sec.rows || []).map((r, i) => (
                            <tr key={i}>{(r || []).map((c, j) => <td key={j} data-label={sec.columns?.[j] || ""}>{c}</td>)}</tr>
                          ))}
                          {Array.isArray(sec.totals) && <tr className="font-bold">{sec.totals.map((c, j) => <td key={j} data-label={c ? sec.columns?.[j] || "" : ""}>{c}</td>)}</tr>}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              {doc.summary && doc.type !== "notice" && <p className="text-sm text-muted">{doc.summary}</p>}
            </div>
          )}
        </div>
        {doc && (
          <div className="flex flex-wrap justify-between gap-2 border-t border-[rgb(var(--line))] px-5 py-3">
            <button type="button" onClick={remove} className="btn-soft !text-[rgb(var(--danger))]">
              <Icon name="trash" size={16} /> রেকর্ড মুছুন
            </button>
            {doc.type !== "report" && (
              <button type="button" onClick={again} className="btn-rbc">
                <Icon name="download" size={16} /> আবার ডাউনলোড
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/** Admin log of every generated notice, receipt and report. */
const DocumentHistory = () => {
  const [type, setType] = useState("");
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setQuery(q);
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [q]);

  const load = useCallback(() => {
    setError(null);
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    if (type) params.set("type", type);
    if (query.trim()) params.set("q", query.trim());
    apiFetch(`/api/v1/documents?${params}`)
      .then((r) => setData(r?.payload || { items: [], total: 0, counts: {} }))
      .catch(setError);
  }, [type, query, page]);
  useEffect(load, [load]);

  const items = data?.items || [];
  const pages = Math.max(1, Math.ceil((data?.total || 0) / 20));
  const counts = data?.counts || {};
  const all = Object.values(counts).reduce((s, n) => s + n, 0);

  return (
    <div className="page-shell">
      <PageHeader title="সংরক্ষিত ডকুমেন্ট" subtitle="তৈরি করা প্রতিটি নোটিশ, টাকার রশিদ ও রিপোর্টের পূর্ণ তথ্য — কে, কবে, কী তৈরি করেছেন" />

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" className="tabs-rbc">
          {TYPES.map(([key, label, icon]) => (
            <button key={key || "all"} type="button" role="tab" aria-selected={type === key} onClick={() => (setType(key), setPage(1))} className="tab-rbc">
              <Icon name={icon} size={16} /> {label}
              <span className="chip chip-muted !px-1.5 !py-0">{bn(key ? counts[key] || 0 : all)}</span>
            </button>
          ))}
        </div>
        <label className="relative !my-0 block lg:w-80">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <Icon name="search" size={16} />
          </span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="নাম, নম্বর বা বিষয় দিয়ে খুঁজুন" className="input-rbc pl-10" />
        </label>
      </div>

      {error ? (
        <EmptyState title="তালিকা লোড করা যায়নি" text="সার্ভারের সাথে সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।">
          <button type="button" onClick={load} className="btn-soft mt-2">আবার চেষ্টা করুন</button>
        </EmptyState>
      ) : !data ? (
        <PageSkeleton />
      ) : !items.length ? (
        <EmptyState title="কোনো ডকুমেন্ট পাওয়া যায়নি" text="নোটিশ বা রশিদ তৈরি করলে এখানে তার রেকর্ড থাকবে।" />
      ) : (
        <>
          <ul className="surface-card divide-y divide-[rgb(var(--line))] overflow-hidden">
            {items.map((doc) => (
              <li key={doc._id}>
                <button type="button" onClick={() => setOpen(doc._id)} className="flex w-full items-start gap-4 px-4 py-4 text-left transition hover:bg-[rgb(var(--brand)/0.03)]">
                  <span className={`chip ${TYPE_CHIP[doc.type]} mt-0.5 shrink-0`}>{TYPE_LABEL[doc.type]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{doc.title}</span>
                    {doc.summary && <span className="mt-0.5 line-clamp-1 block text-sm text-muted">{doc.summary}</span>}
                    <span className="mt-1 block text-xs text-muted">
                      {doc.number && <>নং {doc.number} · </>}
                      {doc.createdBy?.name || doc.createdBy?.email} · {when(doc.createdAt)}
                    </span>
                  </span>
                  <Icon name="arrowRight" size={16} className="mt-1 shrink-0 text-muted" />
                </button>
              </li>
            ))}
          </ul>
          {pages > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="btn-soft disabled:opacity-40">আগের পাতা</button>
              <span className="text-sm text-muted">{bn(page)} / {bn(pages)}</span>
              <button type="button" disabled={page >= pages} onClick={() => setPage((p) => p + 1)} className="btn-soft disabled:opacity-40">পরের পাতা</button>
            </div>
          )}
        </>
      )}

      {open && createPortal(<DocumentView id={open} onClose={() => setOpen(null)} onDeleted={() => (setOpen(null), load())} />, document.body)}
    </div>
  );
};

export default isAdmin(DocumentHistory);
