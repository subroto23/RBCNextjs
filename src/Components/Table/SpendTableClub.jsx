"use client";
import isRbc from "@/middleware/isRbc";
import { useGetAllSpendsQuery } from "@/redux/services/spends/spendsApi";
import FinanceTable from "./FinanceTable";

const byType = (type) => (item) => item.type === type;

const SPEND_CONFIG = {
  title: "গ্রাম এবং ক্লাবের ব্যয়ের বিবরণ",
  personLabel: "ব্যয়কারী",
  useList: (category) => useGetAllSpendsQuery(category),
  fields: { date: "spendDate", person: "spenderName", details: "spendDetails", value: "spendValue" },
  categories: [["", "সব"], ["village", "গ্রাম"], ["rbc", "ক্লাব"], ["bank", "ব্যাংক"]],
  summaries: [
    { label: "মোট ব্যয়", match: (i) => i.type !== "bank" },
    { label: "ব্যাংকে জমা", match: byType("bank") },
    { label: "বিদ্যুৎ বিল", match: byType("bidhut") },
    { label: "টিভি মেরামত", match: byType("tv") },
    { label: "উৎসব আয়োজনে", match: byType("festival") },
    { label: "অনুদান", match: byType("onudan") },
    { label: "অন্যান্য", match: byType("others") },
  ],
};

const SpandViewsTableClub = () => <FinanceTable config={SPEND_CONFIG} />;

export default isRbc(SpandViewsTableClub);
