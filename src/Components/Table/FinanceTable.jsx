"use client";
import { useMemo, useState } from "react";
import PageHeader from "../ui/PageHeader";
import Skeleton from "../ui/Skeleton";
import EmptyState from "../ui/EmptyState";
import Icon from "../Icon/Icon";
import { bn, bnDate, taka } from "../ui/format";

/**
 * Income / expense register.
 *
 * config = {
 *   title, useList, fields: { date, person, details, value },
 *   categories: [[value, label]], summaries: [{ label, match(item) }]
 * }
 */
const FinanceTable = ({ config }) => {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const { data, isLoading } = config.useList(category);
  const { date, person, details, value } = config.fields;

  const items = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    const q = query.trim();
    return q ? list.filter((item) => `${item[person] || ""} ${item[details] || ""}`.includes(q)) : list;
  }, [data, query, person, details]);

  const sum = (match) => items.filter(match).reduce((total, item) => total + (Number(item[value]) || 0), 0);
  const grandTotal = sum(() => true);

  return (
    <>
      <div className="page-shell">
        <PageHeader title={config.title} subtitle={`মোট ${taka(grandTotal)} · ${bn(items.length)} টি এন্ট্রি`} />

        <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {config.summaries.map((s) => (
            <div key={s.label} className="stat-tile">
              <span className="stat-label">{s.label}</span>
              <span className="stat-value">{taka(sum(s.match))}</span>
            </div>
          ))}
        </div>

        <div className="mb-4 flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input className="input-rbc pl-11" placeholder="নাম বা বিবরণ দিয়ে খুঁজুন" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className={`segmented md:w-auto`} style={{ gridTemplateColumns: `repeat(${config.categories.length}, minmax(0, 1fr))` }} role="group" aria-label="ক্যাটাগরি">
            {config.categories.map(([key, label]) => (
              <button key={key || "all"} type="button" aria-pressed={category === key} onClick={() => setCategory(key)} className="whitespace-nowrap">
                {label}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <Skeleton rows={8} />
        ) : items.length === 0 ? (
          <EmptyState title="কোনো এন্ট্রি পাওয়া যায়নি" />
        ) : (
          <div className="surface-card max-h-[75vh] overflow-auto">
            <table className="table-rbc table-stack">
              <thead>
                <tr>
                  <th className="w-12">#</th>
                  <th>তারিখ</th>
                  <th>{config.personLabel}</th>
                  <th>বিবরণ</th>
                  <th className="num">পরিমাণ</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={item._id}>
                    <td data-label="#" className="text-muted tabular-nums">{bn(idx + 1)}</td>
                    <td data-label="তারিখ" className="whitespace-nowrap">{bnDate(item[date])}</td>
                    <td data-label={config.personLabel} className="font-medium">{item[person]}</td>
                    <td data-label="বিবরণ" className="wrap text-muted">{item[details]}</td>
                    <td data-label="পরিমাণ" className="num font-semibold">{taka(item[value])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default FinanceTable;
