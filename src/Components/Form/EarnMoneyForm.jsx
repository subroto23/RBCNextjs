"use client";
import isAdmin from "@/middleware/isAdmin";
import { useAddNewEarnsMutation } from "@/redux/services/earns/earnsApi";
import LedgerEntryForm from "./LedgerEntryForm";

const CONFIG = {
  title: "আয় যুক্ত করুন",
  subtitle: "ক্লাব বা গ্রামের নতুন আয় লিখুন",
  backHref: "/dashboard/finance?tab=earns",
  categories: [["rbc", "ক্লাব"], ["village", "গ্রাম"]],
  types: [["cada", "মাসিক চাঁদা"], ["dhak", "ঢাকের দক্ষিণা"], ["jomi", "জমির অর্থ"], ["extraPujaMoney", "পূজার অতিরিক্ত অর্থ"], ["pujaCada", "পূজার চাঁদা"], ["others", "অন্যান্য"]],
  personLabel: "জমাদানকারীর নাম",
  fields: { date: "earnDate", person: "senderName", details: "earnDetails", value: "earnValue" },
  submitLabel: "আয় সংরক্ষণ করুন",
};

const EarnMoneyForm = () => {
  const [addEarns] = useAddNewEarnsMutation();
  return <LedgerEntryForm config={CONFIG} onSave={(data) => addEarns(data).unwrap()} />;
};

export default isAdmin(EarnMoneyForm);
