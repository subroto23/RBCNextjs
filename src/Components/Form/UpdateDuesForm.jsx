"use client";
import { useState } from "react";
import isAdmin from "@/middleware/isAdmin";
import {
  useAddDueTransactionMutation,
  useGetDueTransactionsQuery,
  useReverseDueTransactionMutation,
} from "@/redux/services/dues/duesApi";
import PageHeader from "../ui/PageHeader";
import AmountInput from "../ui/AmountInput";
import Skeleton from "../ui/Skeleton";
import EmptyState from "../ui/EmptyState";
import Icon from "../Icon/Icon";
import { bnDate, bnDateTime, taka, toNumber, todayIso } from "../ui/format";
import { confirmAction, notifyError, notifySuccess } from "../ui/feedback";

const ACTIONS = {
  deposit: {
    label: "জমা",
    title: "টাকা জমা নিন",
    help: "বকেয়াকারী টাকা ফেরত দিলে জমা করুন। বাকি কমবে।",
    chip: "chip-success",
    sign: "−",
  },
  give: {
    label: "প্রদান",
    title: "আরও টাকা প্রদান",
    help: "ক্লাব থেকে নতুন করে টাকা দিলে প্রদান করুন। বাকি বাড়বে।",
    chip: "chip-accent",
    sign: "+",
  },
  withdraw: {
    label: "উঠানো",
    title: "জমা থেকে টাকা উঠান",
    help: "জমাকৃত টাকা থেকে ফেরত/উঠিয়ে নিলে ব্যবহার করুন। বাকি বাড়বে।",
    chip: "chip-danger",
    sign: "+",
  },
};

const TransactionForm = ({ dueId, remaining }) => {
  const [type, setType] = useState("deposit");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(todayIso());
  const [save, { isLoading }] = useAddDueTransactionMutation();
  const action = ACTIONS[type];
  const value = toNumber(amount);

  const preview = type === "deposit" ? remaining - value : remaining + value;

  const submit = async (e) => {
    e.preventDefault();
    if (value <= 0) return notifyError(null, "সঠিক টাকার পরিমাণ লিখুন");
    try {
      await save({ id: dueId, type, amount: value, note, date }).unwrap();
      notifySuccess(`${action.label} সংরক্ষণ হয়েছে`);
      setAmount("");
      setNote("");
    } catch (error) {
      notifyError(error);
    }
  };

  return (
    <form onSubmit={submit} className="surface-card space-y-5 p-5 md:p-6">
      <div className="segmented grid-cols-3" role="group" aria-label="লেনদেনের ধরন">
        {Object.entries(ACTIONS).map(([key, item]) => (
          <button key={key} type="button" aria-pressed={type === key} onClick={() => setType(key)}>
            {item.label}
          </button>
        ))}
      </div>
      <div>
        <h2 className="card-title">{action.title}</h2>
        <p className="text-sm text-muted">{action.help}</p>
      </div>
      <AmountInput value={amount} onChange={setAmount} autoFocus />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label className="field-label" htmlFor="date">তারিখ</label>
          <input id="date" type="date" className="input-rbc" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="note">মন্তব্য (ঐচ্ছিক)</label>
          <input id="note" className="input-rbc" maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} placeholder="যেমন: নগদ / বিকাশ" />
        </div>
      </div>
      {value > 0 && (
        <p className="rounded-xl bg-rbc-brand/5 px-4 py-3 text-sm">
          সংরক্ষণের পর বাকি থাকবে <b className="tabular-nums">{taka(preview)}</b>
        </p>
      )}
      <button type="submit" className="btn-rbc w-full" disabled={isLoading}>
        {isLoading ? "সংরক্ষণ হচ্ছে…" : `${action.label} সংরক্ষণ করুন`}
      </button>
    </form>
  );
};

const DueLedger = ({ id }) => {
  const { data, isLoading, isError, error } = useGetDueTransactionsQuery(id);
  const [reverse, { isLoading: reversing }] = useReverseDueTransactionMutation();

  if (isLoading) return <div className="page-shell"><Skeleton rows={6} /></div>;
  if (isError) {
    return (
      <div className="page-shell">
        <EmptyState title="তথ্য পাওয়া যায়নি" text={error?.data?.message} />
      </div>
    );
  }

  const { due, history } = data.payload;

  const undo = async (tx) => {
    const ok = await confirmAction({
      title: "লেনদেনটি বাতিল করবেন?",
      text: `${ACTIONS[tx.type]?.label} ${taka(Math.abs(tx.amount))} এর বিপরীতে একটি সংশোধনী এন্ট্রি যোগ হবে। ইতিহাস মুছবে না।`,
      confirmText: "বাতিল করুন",
    });
    if (!ok) return;
    try {
      await reverse({ id, txId: tx._id }).unwrap();
      notifySuccess("লেনদেনটি বাতিল হয়েছে");
    } catch (err) {
      notifyError(err);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader title={due.name} subtitle={due.source} backHref="/dashboard/dues-center?tab=ledger" />

      <div className="mb-6 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="stat-tile">
          <span className="stat-label">মোট প্রদান</span>
          <span className="stat-value">{taka(due.fixedTk)}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">মোট জমা</span>
          <span className="stat-value text-[rgb(var(--success))]">{taka(due.paidTk)}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">বর্তমান বাকি</span>
          <span className={`stat-value ${due.remaining > 0 ? "text-[rgb(var(--danger))]" : "text-[rgb(var(--success))]"}`}>
            {taka(due.remaining)}
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <TransactionForm dueId={id} remaining={due.remaining} />
        </div>

        <section className="surface-card overflow-hidden">
          <header className="flex items-center gap-2 border-b px-5 py-4" style={{ borderColor: "rgb(var(--line))" }}>
            <Icon name="history" />
            <h2 className="card-title">লেনদেনের ইতিহাস</h2>
            <span className="chip chip-muted ml-auto">{history.length} টি</span>
          </header>
          {history.length === 0 ? (
            <p className="p-8 text-center text-sm text-muted">এখনও কোনো লেনদেন নেই</p>
          ) : (
            <ol className="divide-y" style={{ borderColor: "rgb(var(--line))" }}>
              {history.map((tx) => {
                const meta = ACTIONS[tx.type] || ACTIONS.deposit;
                const cancelled = Boolean(tx.reversedBy);
                return (
                  <li key={tx._id} className={`flex flex-wrap items-center gap-3 px-5 py-4 ${cancelled ? "opacity-50" : ""}`}>
                    <span className={`chip ${tx.reversalOf ? "chip-muted" : meta.chip}`}>{tx.reversalOf ? "সংশোধন" : meta.label}</span>
                    <div className="min-w-0 flex-1">
                      <p className={`font-semibold tabular-nums ${cancelled ? "line-through" : ""}`}>{taka(Math.abs(tx.amount))}</p>
                      <p className="truncate text-xs text-muted">
                        {bnDate(tx.date)}
                        {tx.note ? ` · ${tx.note}` : ""}
                        {tx.createdBy?.name ? ` · ${tx.createdBy.name}` : ""}
                      </p>
                    </div>
                    {tx.after && (
                      <span className="text-right text-xs text-muted tabular-nums">
                        বাকি<br />
                        <b className="text-sm text-rbc-ink">{taka(tx.after.remaining)}</b>
                      </span>
                    )}
                    {!cancelled && !tx.reversalOf && tx.after && (
                      <button type="button" className="btn-icon" title="বাতিল করুন" aria-label="লেনদেন বাতিল" disabled={reversing} onClick={() => undo(tx)}>
                        <Icon name="undo" size={16} />
                      </button>
                    )}
                    {cancelled && <span className="w-full text-xs text-muted sm:w-auto">বাতিল · {bnDateTime(tx.reversedAt)}</span>}
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
};

export default isAdmin(DueLedger);
