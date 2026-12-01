"use client";
import { useState } from "react";
import isAdmin from "@/middleware/isAdmin";
import { apiFetch } from "@/lib/api";
import RichTextEditor from "@/Components/RichTextEditor/RichTextEditor";
import { defaultValue } from "@/Constant";
import PageHeader from "../ui/PageHeader";
import { notifyError, notifySuccess } from "../ui/feedback";
import { bn, taka, toNumber } from "../ui/format";

const CATEGORIES = [
  ["durga", "দুর্গাপূজা"],
  ["kali", "কালীপূজা"],
  ["sorosothi", "সরস্বতী পূজা"],
  ["chotoro", "চৈত্র পূজা"],
  ["basto", "বাস্তু পূজা"],
];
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
const YEARS = Array.from({ length: 2040 - 2015 + 1 }, (_, i) => 2015 + i);
const blank = () => Object.fromEntries([...INCOME, ...SPEND].map(([k]) => [k, ""]));

const MoneyField = ({ label, value, onChange }) => (
  <label className="field">
    <span className="field-label">{label}</span>
    <input value={value} onChange={(e) => onChange(e.target.value)} inputMode="decimal" className="input-rbc text-right tabular-nums" placeholder="০" />
  </label>
);

/** Admin form to record one puja's income and expenses. */
const PujaParbonForm = () => {
  const [title, setTitle] = useState("");
  const [selectYear, setYear] = useState(String(new Date().getFullYear()));
  const [catagory, setCatagory] = useState("");
  const [amounts, setAmounts] = useState(blank);
  const [pronami, setPronami] = useState(defaultValue);
  const [busy, setBusy] = useState(false);

  const set = (key) => (v) => setAmounts((a) => ({ ...a, [key]: v }));
  const totalIncome = INCOME.reduce((s, [k]) => s + toNumber(amounts[k]), 0);
  const totalSpend = SPEND.reduce((s, [k]) => s + toNumber(amounts[k]), 0);
  const balance = totalIncome - totalSpend;

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !catagory || !selectYear) return notifyError(null, "শিরোনাম, বছর ও ক্যাটাগরি নির্বাচন করুন");
    setBusy(true);
    try {
      await apiFetch("/puja/parbon/create", {
        method: "POST",
        body: {
          title: title.trim(),
          catagory,
          selectYear,
          pronami,
          income: INCOME.map(([k]) => ({ [k]: toNumber(amounts[k]) })),
          spend: SPEND.map(([k]) => ({ [k]: toNumber(amounts[k]) })),
        },
      });
      notifySuccess("পূজার হিসাব যুক্ত হয়েছে");
      setTitle("");
      setCatagory("");
      setAmounts(blank());
      setPronami(defaultValue);
    } catch (err) {
      notifyError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader title="পূজার হিসাব যুক্ত করুন" subtitle="আয়, ব্যয় ও প্রণামীর তালিকা — মোট হিসাব নিজে থেকেই হবে" />
      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="surface-card grid gap-4 p-5 sm:grid-cols-3">
            <label className="field sm:col-span-3">
              <span className="field-label">শিরোনাম</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-rbc" placeholder="যেমন: শ্রী শ্রী দুর্গাপূজা" />
            </label>
            <label className="field">
              <span className="field-label">বছর</span>
              <select value={selectYear} onChange={(e) => setYear(e.target.value)} className="input-rbc">
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
            <label className="field sm:col-span-2">
              <span className="field-label">ক্যাটাগরি</span>
              <select value={catagory} onChange={(e) => setCatagory(e.target.value)} className="input-rbc">
                <option value="">নির্বাচন করুন</option>
                {CATEGORIES.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
          </section>

          <section className="surface-card p-5">
            <h2 className="card-title mb-4 text-[rgb(var(--success))]">আয়</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {INCOME.map(([k, l]) => (
                <MoneyField key={k} label={l} value={amounts[k]} onChange={set(k)} />
              ))}
            </div>
          </section>

          <section className="surface-card p-5">
            <h2 className="card-title mb-4 text-[rgb(var(--danger))]">ব্যয়</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SPEND.map(([k, l]) => (
                <MoneyField key={k} label={l} value={amounts[k]} onChange={set(k)} />
              ))}
            </div>
          </section>

          <section className="surface-card space-y-2 p-5">
            <h2 className="card-title">গ্রামবাসীর প্রণামীর তালিকা</h2>
            <RichTextEditor value={pronami} onChange={setPronami} />
          </section>
        </div>

        <aside>
          <div className="surface-card space-y-4 p-5 lg:sticky lg:top-6">
            <h2 className="card-title">সারসংক্ষেপ</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt>মোট আয়</dt>
                <dd className="font-bold text-[rgb(var(--success))]">{taka(totalIncome)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>মোট ব্যয়</dt>
                <dd className="font-bold text-[rgb(var(--danger))]">{taka(totalSpend)}</dd>
              </div>
              <div className="flex justify-between border-t border-[rgb(var(--line))] pt-2 text-base">
                <dt>{balance >= 0 ? "উদ্বৃত্ত" : "ঘাটতি"}</dt>
                <dd className="font-bold">{taka(Math.abs(balance))}</dd>
              </div>
            </dl>
            <p className="text-xs text-muted">বাংলা বা ইংরেজি — যেকোনো সংখ্যায় লিখতে পারবেন ({bn(1250)} বা 1250)।</p>
            <button type="submit" disabled={busy} className="btn-gredient disabled:opacity-60">
              {busy ? "সংরক্ষণ হচ্ছে…" : "হিসাব সংরক্ষণ করুন"}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default isAdmin(PujaParbonForm);
