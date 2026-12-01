"use client";
import isRbc from "@/middleware/isRbc";
import { useGetuserRbcCadaQuery } from "@/redux/services/monthcada/monthcadaSlice";
import PageHeader from "@/Components/ui/PageHeader";
import Skeleton from "@/Components/ui/Skeleton";
import EmptyState from "@/Components/ui/EmptyState";
import { bn } from "@/Components/ui/format";

const MONTHS = ["জানু", "ফেব্রু", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];
const isPaid = (v) => v !== undefined && v !== null && String(v).trim() !== "" && String(v).trim() !== "0";

/** The signed-in member's monthly subscription history, newest year first. */
const UserMonthCada = () => {
  const { data, isLoading, isError } = useGetuserRbcCadaQuery();
  const years = Array.isArray(data?.payment) ? data.payment : [];
  const latestYear = 2014 + years.length;

  return (
    <div className="page-shell">
      <PageHeader title="আমার মাসিক চাঁদা" subtitle="প্রতি মাসে প্রদানকৃত চাঁদার হিসাব" />
      {isLoading ? (
        <Skeleton rows={6} />
      ) : isError ? (
        <EmptyState title="তথ্য লোড করা যায়নি" />
      ) : !years.length ? (
        <EmptyState title="এখনো কোনো চাঁদার তথ্য নেই" />
      ) : (
        <div className="space-y-4">
          {years.map((months, i) => {
            const list = Array.isArray(months) ? months : [];
            const paid = list.filter(isPaid).length;
            return (
              <section key={i} className="surface-card p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="card-title">{bn(latestYear - i).replace(/,/g, "")}</h2>
                  <span className={`chip ${paid === 12 ? "chip-success" : "chip-brand"}`}>{bn(paid)}/১২ মাস</span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
                  {MONTHS.map((m, idx) => {
                    const v = list[idx];
                    const ok = isPaid(v);
                    return (
                      <div key={m} className={`rounded-xl border p-2 text-center ${ok ? "border-[rgb(var(--success)/0.35)] bg-[rgb(var(--success)/0.08)]" : "border-[rgb(var(--line))]"}`}>
                        <p className="text-[11px] text-muted">{m}</p>
                        <p className={`mt-0.5 text-sm font-bold ${ok ? "text-[rgb(var(--success))]" : "text-muted"}`}>{ok ? (/^\d+$/.test(String(v).trim()) ? bn(v) : v) : "—"}</p>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default isRbc(UserMonthCada);
