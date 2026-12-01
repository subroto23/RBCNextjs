"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import isAdmin from "@/middleware/isAdmin";
import { useCreateDuesMutation } from "@/redux/services/dues/duesApi";
import PageHeader from "../ui/PageHeader";
import AmountInput from "../ui/AmountInput";
import { toNumber } from "../ui/format";
import { notifyError, notifySuccess } from "../ui/feedback";

const DuesCreateForm = () => {
  const router = useRouter();
  const [addDues, { isLoading }] = useCreateDuesMutation();
  const [form, setForm] = useState({ name: "", source: "", fixedTk: "", paidTk: "" });
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await addDues({
        name: form.name,
        source: form.source,
        fixedTk: toNumber(form.fixedTk),
        paidTk: toNumber(form.paidTk),
      }).unwrap();
      notifySuccess("বকেয়া তৈরি হয়েছে");
      router.push(`/dashboard/dues-update/${res.payload.insertedId}`);
    } catch (error) {
      notifyError(error);
    }
  };

  return (
    <div className="page-shell page-narrow">
      <PageHeader title="নতুন বকেয়া" subtitle="পরবর্তী সব জমা, প্রদান ও উঠানো লেনদেন পাতা থেকে করা যাবে।" backHref="/dashboard/dues-center?tab=ledger" />
      <form onSubmit={handleSubmit} className="surface-card space-y-5 p-5 md:p-7">
        <div className="field">
          <label className="field-label" htmlFor="name">বকেয়াকারীর নাম</label>
          <input id="name" className="input-rbc" required maxLength={120} value={form.name} onChange={(e) => set("name")(e.target.value)} />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="source">বকেয়ার বিবরণ</label>
          <textarea id="source" className="input-rbc min-h-[96px]" maxLength={500} value={form.source} onChange={(e) => set("source")(e.target.value)} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <AmountInput name="fixedTk" label="প্রদানকৃত (বকেয়ার) পরিমাণ" value={form.fixedTk} onChange={set("fixedTk")} />
          <div className="field">
            <label className="field-label" htmlFor="paidTk">ইতিমধ্যে জমা (ঐচ্ছিক)</label>
            <input id="paidTk" inputMode="decimal" className="input-rbc tabular-nums" placeholder="0" value={form.paidTk} onChange={(e) => set("paidTk")(e.target.value)} />
          </div>
        </div>
        <button type="submit" className="btn-rbc w-full" disabled={isLoading}>
          {isLoading ? "সংরক্ষণ হচ্ছে…" : "বকেয়া তৈরি করুন"}
        </button>
      </form>
    </div>
  );
};

export default isAdmin(DuesCreateForm);
