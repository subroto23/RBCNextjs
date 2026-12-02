"use client";
import { useMemo, useState } from "react";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import { useGetTitleMarquiApiQuery } from "@/redux/services/marqueApi/marqueApiSlice";
import { useGetUserPujaCadaQuery } from "@/redux/services/pujaCada/PujaCadaSlice";
import { bn, taka, toNumber } from "../ui/format";
import Skeleton from "../ui/Skeleton";
import EmptyState from "../ui/EmptyState";
import Icon from "../Icon/Icon";

const FILTERS = [
  ["all", "সবাই"],
  ["paid", "পরিশোধিত"],
  ["due", "বকেয়া"],
];

/** Public list of puja contributions: who was asked for how much and what they paid. */
const PujaCada = () => {
  const { data, isLoading, isError } = useGetUserPujaCadaQuery();
  const { data: titleData } = useGetTitleMarquiApiQuery();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const rows = useMemo(
    () =>
      (Array.isArray(data?.payload) ? data.payload : []).map((r) => {
        const fixed = toNumber(r.fixedTk);
        const paid = toNumber(r.paidTk);
        return { ...r, fixed, paid, due: Math.max(fixed - paid, 0) };
      }),
    [data],
  );

  const totals = useMemo(
    () => rows.reduce((t, r) => ({ fixed: t.fixed + r.fixed, paid: t.paid + r.paid, due: t.due + r.due, dueCount: t.dueCount + (r.due > 0 ? 1 : 0) }), { fixed: 0, paid: 0, due: 0, dueCount: 0 }),
    [rows],
  );

  const shown = rows.filter((r) => {
    if (filter === "paid" && r.due > 0) return false;
    if (filter === "due" && r.due === 0) return false;
    return !query || String(r.name || "").toLowerCase().includes(query.trim().toLowerCase());
  });

  const title = titleData?.payload?.[0]?.title || "পূজার প্রণামী";
  const progress = totals.fixed ? Math.min(100, Math.round((totals.paid / totals.fixed) * 100)) : 0;

  return (
    <main className="page-shell">
      <h1 className="page-title">{title}</h1>
      <p className="mt-3 text-sm text-muted">প্রণামীর ধার্যকৃত ও পরিশোধিত অর্থের হিসাব</p>

      {isLoading ? (
        <div className="mt-8">
          <Skeleton rows={8} />
        </div>
      ) : isError ? (
        <div className="mt-8">
          <EmptyState title="তথ্য লোড করা যায়নি" text="ইন্টারনেট সংযোগ পরীক্ষা করে পেজটি আবার লোড করুন।" />
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="stat-tile">
              <span className="stat-label">মোট ধার্য</span>
              <span className="stat-value">{taka(totals.fixed)}</span>
            </div>
            <div className="stat-tile">
              <span className="stat-label">মোট পরিশোধ</span>
              <span className="stat-value text-[rgb(var(--success))]">{taka(totals.paid)}</span>
            </div>
            <div className="stat-tile">
              <span className="stat-label">মোট বকেয়া</span>
              <span className="stat-value text-[rgb(var(--danger))]">{taka(totals.due)}</span>
            </div>
            <div className="stat-tile">
              <span className="stat-label">বকেয়াদার</span>
              <span className="stat-value">
                {bn(totals.dueCount)} / {bn(rows.length)} জন
              </span>
            </div>
          </div>

          <div className="surface-card mt-4 p-4">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-semibold">আদায়ের অগ্রগতি</span>
              <span className="font-bold text-[rgb(var(--brand))]">{bn(progress)}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[rgb(var(--ink)/0.08)]">
              <div className="h-full rounded-full bg-gradient-to-r from-[rgb(var(--brand))] to-[rgb(var(--success))] transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative !my-0 block sm:w-72">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                <Icon name="search" size={16} />
              </span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="নাম দিয়ে খুঁজুন" className="input-rbc pl-10" />
            </label>
            <div role="tablist" className="tabs-rbc">
              {FILTERS.map(([key, label]) => (
                <button key={key} type="button" role="tab" aria-selected={filter === key} onClick={() => setFilter(key)} className="tab-rbc">
                  {label}
                </button>
              ))}
            </div>
          </div>

          {!shown.length ? (
            <div className="mt-4">
              <EmptyState title="কোনো তথ্য পাওয়া যায়নি" />
            </div>
          ) : (
            <div className="surface-card mt-4 overflow-x-auto">
              <table className="table-rbc table-stack">
                <thead>
                  <tr>
                    <th className="w-12">#</th>
                    <th>নাম</th>
                    <th className="num">ধার্যকৃত</th>
                    <th className="num">পরিশোধ</th>
                    <th className="num">অবস্থা</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((r, i) => (
                    <tr key={r._id || i}>
                      <td data-label="#" className="text-muted">{bn(i + 1)}</td>
                      <td data-label="নাম" className="font-semibold">{r.name}</td>
                      <td data-label="ধার্যকৃত" className="num">{taka(r.fixed)}</td>
                      <td data-label="পরিশোধ" className="num">{taka(r.paid)}</td>
                      <td data-label="অবস্থা" className="num">
                        {r.due > 0 ? <span className="chip chip-danger">বাকি {taka(r.due)}</span> : <span className="chip chip-success">পরিশোধিত</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </main>
  );
};

// Not a public page: signed-in members only (same roles as the menu link).
export default isNotOnlyUser(PujaCada);
