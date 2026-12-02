"use client";
import { useState } from "react";
import PageHeader from "../ui/PageHeader";
import AmountInput from "../ui/AmountInput";
import { notifyError, notifySuccess } from "../ui/feedback";
import { todayIso, toNumber } from "../ui/format";

const Choice = ({ label, options, value, onChange }) => (
  <div className="field">
    <span className="field-label">{label}</span>
    <div className="flex flex-wrap gap-2">
      {options.map(([v, l]) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          aria-pressed={value === v}
          className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
            value === v ? "border-[rgb(var(--brand))] bg-[rgb(var(--brand-solid))] text-white" : "border-[rgb(var(--line))] hover:border-[rgb(var(--brand)/0.5)]"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  </div>
);

/**
 * Shared income / expense entry form.
 * config: { title, subtitle, backHref, categories, types, personLabel, fields: { date, person, details, value }, submitLabel }
 */
const LedgerEntryForm = ({ config, onSave }) => {
  const [catagory, setCatagory] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState(todayIso());
  const [person, setPerson] = useState("");
  const [details, setDetails] = useState("");
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const value = toNumber(amount);
    if (!catagory || !type) return notifyError(null, "ক্যাটাগরি ও ধরন নির্বাচন করুন");
    if (!date) return notifyError(null, "তারিখ দিন");
    if (!value || value <= 0) return notifyError(null, "সঠিক টাকার পরিমাণ লিখুন");
    const f = config.fields;
    setBusy(true);
    try {
      await onSave({ [f.date]: date, [f.person]: person.trim(), [f.details]: details.trim(), [f.value]: value, catagory, type });
      notifySuccess("সংরক্ষণ হয়েছে");
      setPerson("");
      setDetails("");
      setAmount("");
      setType("");
    } catch (err) {
      notifyError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page-shell page-narrow">
      <PageHeader title={config.title} subtitle={config.subtitle} backHref={config.backHref} />
      <form onSubmit={submit} className="surface-card space-y-6 p-5 sm:p-6">
        <Choice label="ক্যাটাগরি" options={config.categories} value={catagory} onChange={setCatagory} />
        <Choice label="ধরন" options={config.types} value={type} onChange={setType} />
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field">
            <span className="field-label">তারিখ</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-rbc" required />
          </label>
          <label className="field">
            <span className="field-label">{config.personLabel}</span>
            <input value={person} onChange={(e) => setPerson(e.target.value)} className="input-rbc" placeholder="নাম লিখুন" />
          </label>
        </div>
        <label className="field">
          <span className="field-label">বিবরণ</span>
          <input value={details} onChange={(e) => setDetails(e.target.value)} className="input-rbc" placeholder="সংক্ষিপ্ত বিবরণ" />
        </label>
        <AmountInput value={amount} onChange={setAmount} />
        <button type="submit" disabled={busy} className="btn-gredient disabled:opacity-60">
          {busy ? "সংরক্ষণ হচ্ছে…" : config.submitLabel}
        </button>
      </form>
    </div>
  );
};

export default LedgerEntryForm;
