"use client";
import isRbc from "@/middleware/isRbc";
import { useGetAllEarnsQuery } from "@/redux/services/earns/earnsApi";
import FinanceTable from "./FinanceTable";

const byType = (type) => (item) => item.type === type;

const EARN_CONFIG = {
  title: "গ্রাম এবং ক্লাবের আয়ের বিবরণ",
  personLabel: "জমাদানকারী",
  useList: (category) => useGetAllEarnsQuery(category),
  fields: { date: "earnDate", person: "senderName", details: "earnDetails", value: "earnValue" },
  categories: [["", "সব"], ["village", "গ্রাম"], ["rbc", "ক্লাব"]],
  summaries: [
    { label: "ক্লাবের আয়", match: (i) => i.catagory !== "village" },
    { label: "গ্রামের আয়", match: (i) => i.catagory !== "rbc" },
    { label: "পূজার চাঁদা", match: byType("pujaCada") },
    { label: "মাসিক চাঁদা", match: byType("cada") },
    { label: "ঢাকের দক্ষিণা", match: byType("dhak") },
    { label: "জমি লিজ বাবদ", match: byType("jomi") },
    { label: "পূজার অতিরিক্ত", match: byType("extraPujaMoney") },
    { label: "অন্যান্য", match: byType("others") },
  ],
};

const EarnsViewsTableClub = () => <FinanceTable config={EARN_CONFIG} />;

export default isRbc(EarnsViewsTableClub);
