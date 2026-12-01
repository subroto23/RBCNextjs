"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import isAdmin from "@/middleware/isAdmin";
import { useDeleteDuesMutation, useGetAllDuesQuery } from "@/redux/services/dues/duesApi";
import PageHeader from "@/Components/ui/PageHeader";
import Skeleton from "@/Components/ui/Skeleton";
import EmptyState from "@/Components/ui/EmptyState";
import Icon from "@/Components/Icon/Icon";
import { bn, taka, toNumber } from "@/Components/ui/format";
import DownloadTableImage from "@/Components/ui/DownloadTableImage";
import { confirmAction, notifyError, notifySuccess } from "@/Components/ui/feedback";

const AllDuesValues = () => {
  const { data, isLoading } = useGetAllDuesQuery();
  const [deleteDues] = useDeleteDuesMutation();
  const [query, setQuery] = useState("");

  const dues = useMemo(() => {
    const list = (Array.isArray(data?.payload) ? data.payload : []).map((d) => {
      const fixed = toNumber(d.fixedTk);
      const paid = toNumber(d.paidTk);
      return { ...d, fixedTk: fixed, paidTk: paid, remaining: d.remaining !== undefined ? toNumber(d.remaining) : Math.max(fixed - paid, 0) };
    });
    const q = query.trim().toLowerCase();
    return q ? list.filter((d) => `${d.name} ${d.source}`.toLowerCase().includes(q)) : list;
  }, [data, query]);

  const totals = useMemo(
    () => dues.reduce((acc, d) => ({ given: acc.given + (d.fixedTk || 0), paid: acc.paid + (d.paidTk || 0) }), { given: 0, paid: 0 }),
    [dues],
  );

  const handleDelete = async (due) => {
    const ok = await confirmAction({
      title: `${due.name} এর হিসাব মুছবেন?`,
      text: "এই বকেয়া এবং এর সব লেনদেনের ইতিহাস স্থায়ীভাবে মুছে যাবে।",
      confirmText: "হ্যাঁ, মুছুন",
    });
    if (!ok) return;
    try {
      await deleteDues(due._id).unwrap();
      notifySuccess("মুছে ফেলা হয়েছে");
    } catch (error) {
      notifyError(error);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="বকেয়া ও লেনদেন"
        subtitle="কারো নাম চাপলে তার জমা, প্রদান, উঠানো ও পুরো ইতিহাস দেখা যাবে।"
        actions={
          <>
            <DownloadTableImage
              title="বকেয়ার তালিকা"
              subtitle={`মোট বাকি ${taka(totals.given - totals.paid)}`}
              fileName="dues"
              columns={[{ label: "#", width: 0.5 }, { label: "নাম", width: 2.6 }, { label: "বিবরণ", width: 2.4 }, { label: "প্রদান", width: 1.5, align: "right" }, { label: "জমা", width: 1.5, align: "right" }, { label: "বাকি", width: 1.6, align: "right", color: "#d9403a" }]}
              rows={dues.filter((d) => d.remaining > 0).map((d, i) => [bn(i + 1), d.name, d.source || "—", taka(d.fixedTk), taka(d.paidTk), taka(d.remaining)])}
              totals={["", "মোট", "", taka(totals.given), taka(totals.paid), taka(totals.given - totals.paid)]}
            />
            <Link href="/dashboard/dues-center?tab=new" className="btn-rbc">
              <Icon name="plus" size={16} /> নতুন বকেয়া
            </Link>
          </>
        }
      />

      <div className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="stat-tile"><span className="stat-label">মোট প্রদান</span><span className="stat-value">{taka(totals.given)}</span></div>
        <div className="stat-tile"><span className="stat-label">মোট জমা</span><span className="stat-value text-[rgb(var(--success))]">{taka(totals.paid)}</span></div>
        <div className="stat-tile"><span className="stat-label">মোট বাকি</span><span className="stat-value text-[rgb(var(--danger))]">{taka(totals.given - totals.paid)}</span></div>
      </div>

      <div className="relative mb-4">
        <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        <input className="input-rbc pl-11" placeholder="নাম বা বিবরণ দিয়ে খুঁজুন" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {isLoading ? (
        <Skeleton />
      ) : dues.length === 0 ? (
        <EmptyState title="কোনো বকেয়া পাওয়া যায়নি" />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="table-rbc table-stack">
            <thead>
              <tr>
                <th>নাম</th>
                <th className="hidden md:table-cell">বিবরণ</th>
                <th className="num">প্রদান</th>
                <th className="num">জমা</th>
                <th className="num">বাকি</th>
                <th aria-label="কাজ" />
              </tr>
            </thead>
            <tbody>
              {dues.map((due) => (
                <tr key={due._id}>
                  <td data-label="নাম">
                    <Link href={`/dashboard/dues-update/${due._id}`} className="font-semibold hover:text-rbc-brand">
                      {due.name}
                    </Link>
                  </td>
                  <td data-label="বিবরণ" className="hidden max-w-xs truncate text-muted md:table-cell">{due.source}</td>
                  <td data-label="প্রদান" className="num">{taka(due.fixedTk)}</td>
                  <td data-label="জমা" className="num">{taka(due.paidTk)}</td>
                  <td data-label="বাকি" className="num">
                    <span className={`chip ${due.remaining > 0 ? "chip-danger" : "chip-success"}`}>
                      {due.remaining > 0 ? taka(due.remaining) : "পরিশোধিত"}
                    </span>
                  </td>
                  <td data-label="" className="whitespace-nowrap text-right">
                    <Link href={`/dashboard/dues-update/${due._id}`} className="btn-soft">লেনদেন</Link>
                    <button type="button" className="btn-icon ml-1" aria-label="মুছুন" onClick={() => handleDelete(due)}>
                      <Icon name="trash" size={16} />
                    </button>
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

export default isAdmin(AllDuesValues);
