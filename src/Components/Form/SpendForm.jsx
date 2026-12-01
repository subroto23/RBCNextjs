"use client";
import isAdmin from "@/middleware/isAdmin";
import { useAddNewSpendsMutation } from "@/redux/services/spends/spendsApi";
import LedgerEntryForm from "./LedgerEntryForm";

const CONFIG = {
  title: "ব্যয় যুক্ত করুন",
  subtitle: "ক্লাব বা গ্রামের নতুন ব্যয় লিখুন",
  backHref: "/dashboard/finance?tab=spends",
  categories: [["rbc", "ক্লাব"], ["village", "গ্রাম"], ["bank", "ব্যাংকে জমা"]],
  types: [["bidhut", "বিদ্যুৎ বিল"], ["tv", "টিভি মেরামত"], ["onudan", "অনুদান"], ["festival", "উৎসব আয়োজন"], ["bank", "ব্যাংকে জমা"], ["others", "অন্যান্য"]],
  personLabel: "ব্যয়কারীর নাম",
  fields: { date: "spendDate", person: "spenderName", details: "spendDetails", value: "spendValue" },
  submitLabel: "ব্যয় সংরক্ষণ করুন",
};

const SpendForm = () => {
  const [addSpend] = useAddNewSpendsMutation();
  return <LedgerEntryForm config={CONFIG} onSave={(data) => addSpend(data).unwrap()} />;
};

export default isAdmin(SpendForm);
