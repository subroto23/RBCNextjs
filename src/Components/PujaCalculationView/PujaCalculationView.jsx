"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import PageSkeleton from "@/Components/ui/PageSkeleton";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import Icon from "@/Components/Icon/Icon";
import EmptyState from "@/Components/ui/EmptyState";

const THEMES = {
  durga: { label: "দুর্গাপূজা", from: "#c2410c", to: "#f59e0b" },
  kali: { label: "কালীপূজা", from: "#1e1b4b", to: "#6d28d9" },
  sorosothi: { label: "সরস্বতী পূজা", from: "#0369a1", to: "#38bdf8" },
  chotoro: { label: "চড়ক পূজা", from: "#065f46", to: "#10b981" },
  basto: { label: "বাস্তু পূজা", from: "#9f1239", to: "#f43f5e" },
};
const fallback = { label: "পূজা", from: "#3b2fc9", to: "#8b5cf6" };

const PujaCard = ({ item }) => {
  const t = THEMES[item.catagory] || fallback;
  return (
    <Link href={`/pujacalculation/details/${item._id}`} className="news-card group block overflow-hidden">
      <div className="relative h-28 p-5 text-white" style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}>
        <span className="absolute right-4 top-4 text-5xl opacity-25">🪔</span>
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur">{t.label}</span>
        <p className="mt-3 text-3xl font-bold">{item.selectYear}</p>
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <p className="font-semibold">{item.title} — {item.selectYear} সালের হিসাব</p>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[rgb(var(--brand)/0.1)] text-[rgb(var(--brand))] transition group-hover:translate-x-0.5">
          <Icon name="arrowRight" size={16} />
        </span>
      </div>
    </Link>
  );
};

/** Grid of puja account cards; members only, fetched with the login token. */
const PujaCalculationList = () => {
  const [items, setItems] = useState(null);
  useEffect(() => {
    apiFetch("/puja/parbon")
      .then((d) => setItems(Array.isArray(d) ? d : []))
      .catch(() => setItems([]));
  }, []);
  if (!items) return <PageSkeleton />;
  return !items.length ? (
    <EmptyState title="কোনো হিসাব পাওয়া যায়নি" />
  ) : (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[...items]
        .sort((a, b) => String(b.selectYear).localeCompare(String(a.selectYear)))
        .map((item) => (
          <PujaCard key={item._id} item={item} />
        ))}
    </div>
  );
};

export default isNotOnlyUser(PujaCalculationList);
