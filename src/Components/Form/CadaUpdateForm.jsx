"use client";
import { useEffect, useState } from "react";
import isAdminOrModerator from "@/middleware/isAdminOrModerator";
import {
  useAddCadaPaymentMutation,
  useGetCadaPaymentsQuery,
  usePujaCadaUpdateMutation,
} from "@/redux/services/pujaCada/PujaCadaSlice";
import PageHeader from "../ui/PageHeader";
import AmountInput from "../ui/AmountInput";
import Skeleton from "../ui/Skeleton";
import EmptyState from "../ui/EmptyState";
import Icon from "../Icon/Icon";
import IncomeToggle from "./IncomeToggle";
import { bnDate, taka, toNumber, todayIso } from "../ui/format";
import { notifyError, notifySuccess } from "../ui/feedback";

const PaymentForm = ({ cada }) => {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(todayIso());
  const [addToIncome, setAddToIncome] = useState(true);
  const [category, setCategory] = useState("village");
  const [pay, { isLoading }] = useAddCadaPaymentMutation();
  const value = toNumber(amount);
  const remaining = Math.max(0, toNumber(cada.fixedTk) - toNumber(cada.paidTk));

  const submit = async (e) => {
    e.preventDefault();
    if (value <= 0) return notifyError(null, "সঠিক টাকার পরিমাণ লিখুন");
    try {
      const res = await pay({ id: cada._id, amount: value, note, date, addToIncome, category }).unwrap();
      notifySuccess(res.message);
      setAmount("");
      setNote("");
    } catch (error) {
      notifyError(
        error,
        addToIncome ? "সংরক্ষণ হয়নি। চাইলে 'আয়ের টেবিলে যোগ' বন্ধ করে আগের নিয়মে করতে পারেন।" : undefined,
      );
    }
  };

  return (
    <form onSubmit={submit} className="surface-card space-y-5 p-5 md:p-6">
      <div>
        <h2 className="card-title">নতুন জমা</h2>
        <p className="text-sm text-muted">কত টাকা জমা দিলেন শুধু সেটি লিখুন, মোট হিসাব নিজে থেকেই হবে।</p>
      </div>
      <AmountInput value={amount} onChange={setAmount} autoFocus hint={remaining > 0 ? `বাকি আছে ${taka(remaining)}` : "পুরো চাঁদা পরিশোধিত"} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label className="field-label" htmlFor="date">তারিখ</label>
          <input id="date" type="date" className="input-rbc" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="note">মন্তব্য (ঐচ্ছিক)</label>
          <input id="note" className="input-rbc" maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} placeholder="যেমন: ২য় কিস্তি" />
        </div>
      </div>
      <IncomeToggle enabled={addToIncome} onToggle={setAddToIncome} category={category} onCategory={setCategory} />
      <button type="submit" className="btn-rbc w-full" disabled={isLoading}>
        {isLoading ? "সংরক্ষণ হচ্ছে…" : value > 0 ? `${taka(value)} জমা করুন` : "জমা করুন"}
      </button>
    </form>
  );
};

const DetailsForm = ({ cada }) => {
  const [name, setName] = useState(cada.name);
  const [fixedTk, setFixedTk] = useState(String(cada.fixedTk ?? ""));
  const [update, { isLoading }] = usePujaCadaUpdateMutation();
  useEffect(() => {
    setName(cada.name);
    setFixedTk(String(cada.fixedTk ?? ""));
  }, [cada.name, cada.fixedTk]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await update({ id: cada._id, name, fixedTk: toNumber(fixedTk) }).unwrap();
      notifySuccess("তথ্য আপডেট হয়েছে");
    } catch (error) {
      notifyError(error);
    }
  };

  return (
    <form onSubmit={submit} className="surface-card space-y-4 p-5">
      <h2 className="card-title">নাম ও ধার্য পরিমাণ</h2>
      <div className="field">
        <label className="field-label" htmlFor="name">প্রদানকারীর নাম</label>
        <input id="name" className="input-rbc" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="field">
        <label className="field-label" htmlFor="fixedTk">ধার্যকৃত অর্থ</label>
        <input id="fixedTk" inputMode="decimal" className="input-rbc tabular-nums" value={fixedTk} onChange={(e) => setFixedTk(e.target.value)} />
      </div>
      <button type="submit" className="btn-ghost-rbc w-full" disabled={isLoading}>
        {isLoading ? "আপডেট হচ্ছে…" : "তথ্য আপডেট করুন"}
      </button>
    </form>
  );
};

const CadaUpdateForm = ({ id }) => {
  const { data, isLoading, isError, error } = useGetCadaPaymentsQuery(id);

  if (isLoading) return <div className="page-shell"><Skeleton rows={6} /></div>;
  if (isError) return <div className="page-shell"><EmptyState title="তথ্য পাওয়া যায়নি" text={error?.data?.message} /></div>;

  const { cada, history } = data.payload;
  const fixed = toNumber(cada.fixedTk);
  const paid = toNumber(cada.paidTk);
  const progress = fixed > 0 ? Math.min(100, Math.round((paid / fixed) * 100)) : 0;

  return (
    <div className="page-shell">
      <PageHeader title={cada.name} subtitle="পূজার চাঁদা (প্রণামী)" backHref="/dashboard/pronami?tab=list" />

      <div className="surface-card mb-6 p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-muted">জমা হয়েছে</p>
            <p className="text-3xl font-bold tabular-nums">{taka(paid)}</p>
          </div>
          <p className="text-sm text-muted">
            ধার্য <b className="text-rbc-ink">{taka(fixed)}</b> · বাকি{" "}
            <b className={paid >= fixed ? "text-[rgb(var(--success))]" : "text-[rgb(var(--danger))]"}>{taka(Math.max(0, fixed - paid))}</b>
          </p>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-gray-200" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-gradient-to-r from-[rgb(var(--brand))] to-[rgb(var(--accent))] transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,400px)_1fr]">
        <div className="space-y-6">
          <PaymentForm cada={cada} />
          <DetailsForm cada={cada} />
        </div>
        <section className="surface-card self-start overflow-hidden">
          <header className="flex items-center gap-2 border-b px-5 py-4" style={{ borderColor: "rgb(var(--line))" }}>
            <Icon name="history" />
            <h2 className="card-title">জমার ইতিহাস</h2>
            <span className="chip chip-muted ml-auto">{history.length} টি</span>
          </header>
          {history.length === 0 ? (
            <p className="p-8 text-center text-sm text-muted">এই পাতা থেকে করা জমা এখানে দেখা যাবে</p>
          ) : (
            <ol className="divide-y" style={{ borderColor: "rgb(var(--line))" }}>
              {history.map((p) => (
                <li key={p._id} className="flex flex-wrap items-center gap-3 px-5 py-4">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[rgb(var(--success)/0.12)] text-[rgb(var(--success))]">
                    <Icon name="check" size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold tabular-nums">{taka(p.amount)}</p>
                    <p className="truncate text-xs text-muted">
                      {bnDate(p.date)}
                      {p.note ? ` · ${p.note}` : ""}
                      {p.createdBy?.name ? ` · ${p.createdBy.name}` : ""}
                    </p>
                  </div>
                  <span className={`chip ${p.earnId ? "chip-brand" : "chip-muted"}`}>{p.earnId ? "আয়ে যুক্ত" : "শুধু চাঁদা"}</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
};

export default isAdminOrModerator(CadaUpdateForm);
