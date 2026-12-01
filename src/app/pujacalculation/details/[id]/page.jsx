import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import SafeHtml from "@/Components/SafeHtml/SafeHtml";
import Icon from "@/Components/Icon/Icon";
import { bn, taka, toNumber } from "@/Components/ui/format";
import { API_URL } from "@/lib/apiUrl";

export const revalidate = 3600; // safety net; content changes revalidate on demand

const getPuja = async (id) => {
  try {
    const res = await fetch(`${API_URL}/puja/parbon/single/puja/${encodeURIComponent(id)}`, { next: { revalidate: 3600, tags: ["puja"] } });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
};

const INCOME = [
  ["vPronami", "গ্রামের প্রণামী"],
  ["totalGift", "অনুদান অর্থ"],
  ["govtGift", "সরকারি অনুদান"],
];
const SPEND = [
  ["protima", "প্রতিমা"],
  ["birammon", "ব্রাহ্মণ দক্ষিণা"],
  ["spendPuja", "পূজা বাবদ"],
  ["prosadh", "প্রসাদ"],
  ["decoration", "ডেকোরেশন"],
  ["boxLight", "বক্স লাইট"],
  ["ancher", "আনসার"],
  ["otherSpand", "অন্যান্য"],
];

// Each entry is stored as a one-key object in an array; read by key, not position.
const pick = (list, key) => toNumber((Array.isArray(list) ? list : []).find((o) => o && key in o)?.[key]);

const Breakdown = ({ title, rows, total, tone }) => (
  <div className="surface-card p-5">
    <div className="mb-4 flex items-center justify-between">
      <h2 className="card-title">{title}</h2>
      <span className={`chip ${tone === "up" ? "chip-success" : "chip-danger"}`}>{taka(total)}</span>
    </div>
    <ul className="space-y-3">
      {rows.map(([label, value]) => (
        <li key={label}>
          <div className="mb-1 flex justify-between text-sm">
            <span>{label}</span>
            <span className="font-semibold tabular-nums">{taka(value)}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[rgb(var(--ink)/0.07)]">
            <div className={`h-full rounded-full ${tone === "up" ? "bg-[rgb(var(--success))]" : "bg-[rgb(var(--danger))]"}`} style={{ width: `${total ? (value / total) * 100 : 0}%` }} />
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export async function generateMetadata({ params }) {
  const data = await getPuja(params.id);
  return { title: data ? `${data.title} ${data.selectYear} — আয়-ব্যয় || রূপসী বাংলা ক্লাব` : "পূজার হিসাব" };
}

const page = async ({ params }) => {
  const data = await getPuja(params.id);
  if (!data) notFound();
  const { title, selectYear, income, spend, pronami } = data;

  const incomeRows = INCOME.map(([k, l]) => [l, pick(income, k)]).filter(([, v]) => v);
  const spendRows = SPEND.map(([k, l]) => [l, pick(spend, k)]).filter(([, v]) => v);
  const totalIncome = incomeRows.reduce((s, [, v]) => s + v, 0);
  const totalSpend = spendRows.reduce((s, [, v]) => s + v, 0);
  const balance = totalIncome - totalSpend;

  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Link href="/pujacalculation" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-[rgb(var(--brand))]">
          <Icon name="arrowLeft" size={16} /> সব হিসাব
        </Link>
        <h1 className="page-title">
          {title} {bn(selectYear).replace(/,/g, "")} — আয়-ব্যয়
        </h1>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="stat-tile">
            <span className="stat-label">মোট আয়</span>
            <span className="stat-value text-[rgb(var(--success))]">{taka(totalIncome)}</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">মোট ব্যয়</span>
            <span className="stat-value text-[rgb(var(--danger))]">{taka(totalSpend)}</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">{balance >= 0 ? "উদ্বৃত্ত" : "ঘাটতি"}</span>
            <span className={`stat-value ${balance >= 0 ? "text-[rgb(var(--brand))]" : "text-[rgb(var(--danger))]"}`}>{taka(Math.abs(balance))}</span>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Breakdown title="আয়ের বিবরণ" rows={incomeRows} total={totalIncome} tone="up" />
          <Breakdown title="ব্যয়ের বিবরণ" rows={spendRows} total={totalSpend} tone="down" />
        </div>

        {pronami && (
          <section className="surface-card mt-6 p-5">
            <h2 className="card-title mb-4">গ্রামবাসীর প্রণামীর তালিকা</h2>
            <SafeHtml html={pronami} className="rich-content gap-6 sm:columns-2 lg:columns-3" />
          </section>
        )}
      </main>
      <Footer />
    </>
  );
};

export default page;
