"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import isAdminOrModerator from "@/middleware/isAdminOrModerator";
import { useGetUserPujaCadaQuery } from "@/redux/services/pujaCada/PujaCadaSlice";
import PageHeader from "../ui/PageHeader";
import Skeleton from "../ui/Skeleton";
import EmptyState from "../ui/EmptyState";
import Icon from "../Icon/Icon";
import { taka, toNumber } from "../ui/format";

const UsersAllCadaData = () => {
  const { data, isLoading } = useGetUserPujaCadaQuery();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const rows = useMemo(() => {
    const list = (data?.payload || []).map((c) => ({ ...c, fixed: toNumber(c.fixedTk), paid: toNumber(c.paidTk) }));
    const q = query.trim();
    return list
      .filter((c) => (q ? c.name?.includes(q) : true))
      .filter((c) => (filter === "due" ? c.paid < c.fixed : filter === "done" ? c.paid >= c.fixed : true));
  }, [data, query, filter]);

  const totals = rows.reduce((t, c) => ({ fixed: t.fixed + c.fixed, paid: t.paid + c.paid }), { fixed: 0, paid: 0 });

  return (
    <div className="page-shell">
      <PageHeader
        title="পূজার চাঁদা"
        subtitle="'জমা' চাপলে টাকার পরিমাণ লিখুন, আয়ের টেবিলে নিজে থেকেই যোগ হবে।"
        actions={<Link href="/dashboard/pronami?tab=new" className="btn-rbc"><Icon name="plus" size={16} /> নতুন প্রণামী</Link>}
      />
      <div className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="stat-tile"><span className="stat-label">মোট ধার্য</span><span className="stat-value">{taka(totals.fixed)}</span></div>
        <div className="stat-tile"><span className="stat-label">মোট জমা</span><span className="stat-value text-[rgb(var(--success))]">{taka(totals.paid)}</span></div>
        <div className="stat-tile"><span className="stat-label">মোট বাকি</span><span className="stat-value text-[rgb(var(--danger))]">{taka(Math.max(0, totals.fixed - totals.paid))}</span></div>
      </div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input-rbc pl-11" placeholder="নাম দিয়ে খুঁজুন" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="segmented grid-cols-3 sm:w-80" role="group" aria-label="ফিল্টার">
          {[["all", "সব"], ["due", "বাকি আছে"], ["done", "পরিশোধিত"]].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <Skeleton />
      ) : rows.length === 0 ? (
        <EmptyState title="কোনো তথ্য পাওয়া যায়নি" />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="table-rbc table-stack">
            <thead>
              <tr>
                <th>নাম</th>
                <th className="num">ধার্য</th>
                <th className="num">জমা</th>
                <th className="num">অবস্থা</th>
                <th aria-label="কাজ" />
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c._id}>
                  <td data-label="নাম" className="font-semibold">{c.name}</td>
                  <td data-label="ধার্য" className="num">{taka(c.fixed)}</td>
                  <td data-label="জমা" className="num">{taka(c.paid)}</td>
                  <td data-label="অবস্থা" className="num">
                    <span className={`chip ${c.paid >= c.fixed ? "chip-success" : "chip-danger"}`}>
                      {c.paid >= c.fixed ? "পরিশোধিত" : `বাকি ${taka(c.fixed - c.paid)}`}
                    </span>
                  </td>
                  <td data-label="" className="text-right">
                    <Link href={`/dashboard/useralllcada/${c._id}`} className="btn-soft">জমা</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default isAdminOrModerator(UsersAllCadaData);
