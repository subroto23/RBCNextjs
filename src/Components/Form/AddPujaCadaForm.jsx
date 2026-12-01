"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import isAdminOrModerator from "@/middleware/isAdminOrModerator";
import { useAddPujaCadaMutation } from "@/redux/services/pujaCada/PujaCadaSlice";
import PageHeader from "../ui/PageHeader";
import AmountInput from "../ui/AmountInput";
import IncomeToggle from "./IncomeToggle";
import { toNumber } from "../ui/format";
import { notifyError, notifySuccess } from "../ui/feedback";

const CadaForm = () => {
  const router = useRouter();
  const [addCada, { isLoading }] = useAddPujaCadaMutation();
  const [name, setName] = useState("");
  const [fixedTk, setFixedTk] = useState("");
  const [paidTk, setPaidTk] = useState("");
  const [addToIncome, setAddToIncome] = useState(true);
  const [category, setCategory] = useState("village");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCada({ name, fixedTk: toNumber(fixedTk), paidTk: toNumber(paidTk), addToIncome, category }).unwrap();
      notifySuccess("প্রণামী সংযুক্ত হয়েছে");
      router.push("/dashboard/pronami?tab=list");
    } catch (error) {
      notifyError(error);
    }
  };

  return (
    <div className="page-shell page-narrow">
      <PageHeader title="নতুন প্রণামী" backHref="/dashboard/pronami?tab=list" />
      <form onSubmit={handleSubmit} className="surface-card space-y-5 p-5 md:p-7">
        <div className="field">
          <label className="field-label" htmlFor="name">চাঁদা প্রদানকারীর নাম</label>
          <input id="name" className="input-rbc" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <AmountInput name="fixedTk" label="ধার্যকৃত অর্থ" value={fixedTk} onChange={setFixedTk} />
        <div className="field">
          <label className="field-label" htmlFor="paidTk">এখনই জমা দিলে (ঐচ্ছিক)</label>
          <input id="paidTk" inputMode="decimal" className="input-rbc tabular-nums" placeholder="0" value={paidTk} onChange={(e) => setPaidTk(e.target.value)} />
        </div>
        {toNumber(paidTk) > 0 && (
          <IncomeToggle enabled={addToIncome} onToggle={setAddToIncome} category={category} onCategory={setCategory} />
        )}
        <button type="submit" className="btn-rbc w-full" disabled={isLoading}>
          {isLoading ? "সংরক্ষণ হচ্ছে…" : "সংযুক্ত করুন"}
        </button>
      </form>
    </div>
  );
};

export default isAdminOrModerator(CadaForm);
