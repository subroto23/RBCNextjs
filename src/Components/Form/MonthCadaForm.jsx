"use client";
import { useContext, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import { AuthContext } from "../AuthProvider/AuthProvider";
import Icon from "../Icon/Icon";
import PageSkeleton from "../ui/PageSkeleton";
import isAdmin from "@/middleware/isAdmin";
import { useGetAllUsersQuery } from "@/redux/services/authUser/authUserSlice";
import { useAddNewMonthCadaMutation } from "@/redux/services/monthcada/monthcadaSlice";
import PageHeader from "../ui/PageHeader";
import AmountInput from "../ui/AmountInput";
import { notifyError, notifySuccess } from "../ui/feedback";
import { bn, taka, toNumber } from "../ui/format";

// The receipt editor loads only when a payment has been saved.
const PayslipEditor = dynamic(() => import("../tools/PayslipTool").then((m) => m.PayslipEditor), { ssr: false, loading: () => <PageSkeleton /> });

const RC_MONTHS = ["জানুয়ারী", "ফেব্রয়ারী", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const monthLabel = (m) => (m ? `${RC_MONTHS[m.month - 1]} ${m.year}` : "");

/** Shown after a payment is saved: the receipt, pre-filled, to check and download. */
const ReceiptModal = ({ receipt, receiverName, onClose }) =>
  createPortal(
  <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label="টাকার রশিদ">
    <div className="surface-card my-auto w-full max-w-6xl">
      <div className="flex items-start justify-between gap-3 border-b border-[rgb(var(--line))] px-5 py-4">
        <div>
          <p className="card-title">চাঁদা জমা হয়েছে — রশিদ তৈরি করুন</p>
          <p className="mt-1 text-sm text-muted">তথ্য মিলিয়ে নিন, প্রয়োজনে বদলান, তারপর ডাউনলোড করুন।</p>
        </div>
        <button type="button" onClick={onClose} className="btn-icon" aria-label="বন্ধ করুন">
          <Icon name="close" />
        </button>
      </div>
      <div className="grid gap-3 border-b border-[rgb(var(--line))] bg-[rgb(var(--success)/0.06)] px-5 py-4 sm:grid-cols-4">
        <div>
          <p className="text-xs text-muted">সদস্য</p>
          <p className="font-semibold">{receipt.member.name}</p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs text-muted">যে মাসগুলোর চাঁদা পরিশোধ হলো</p>
          <p className="font-semibold">
            {monthLabel(receipt.period.from)} থেকে {monthLabel(receipt.period.to)} পর্যন্ত ({bn(receipt.paidMonths)} মাস)
          </p>
        </div>
        <div>
          <p className="text-xs text-muted">মোট জমা</p>
          <p className="font-semibold text-[rgb(var(--success))]">{taka(receipt.amount)}</p>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <PayslipEditor
          embedded
          initial={{
            payer: { name: receipt.member.name },
            receiverName,
            rows: [
              {
                source: "monthly",
                fromMonth: String(receipt.period.from.month),
                fromYear: String(receipt.period.from.year),
                toMonth: String(receipt.period.to.month),
                toYear: String(receipt.period.to.year),
                amount: String(receipt.amount),
              },
            ],
          }}
        />
      </div>
    </div>
  </div>,
    document.body,
  );

const RATES = [50, 100, 150, 200];
const MEMBER_ROLES = ["rbc", "moderator", "admin"];
// Amounts of 10 taka or less are ignored, as before.
const months = (amount, rate) => (amount > 10 ? Math.floor(amount / rate) : 0);

const MonthCadaForm = () => {
  const { user } = useContext(AuthContext);
  const { data } = useGetAllUsersQuery();
  const [receipt, setReceipt] = useState(null);
  const [addMonthCada, { isLoading }] = useAddNewMonthCadaMutation();
  const [sender, setSender] = useState("");
  const [rate, setRate] = useState(50);
  const [paid, setPaid] = useState("");
  const [discount, setDiscount] = useState("");

  const members = useMemo(() => (Array.isArray(data) ? data.filter((m) => MEMBER_ROLES.includes(m.role)) : []), [data]);
  const payMonths = months(toNumber(paid), rate);
  const discountMonths = months(toNumber(discount), rate);

  const submit = async (e) => {
    e.preventDefault();
    if (!sender) return notifyError(null, "সদস্য নির্বাচন করুন");
    if (!payMonths && !discountMonths) return notifyError(null, `কমপক্ষে এক মাসের (${taka(rate)}) টাকা লিখুন`);
    try {
      const res = await addMonthCada({ pay: payMonths, discount: discountMonths, email: sender, perValue: rate }).unwrap();
      notifySuccess("চাঁদা আপডেট হয়েছে");
      // Open the pre-filled receipt when money was received (not for a waiver).
      if (res?.period && res.paidMonths > 0) {
        const name = res.member?.name || members.find((m) => m.email === sender)?.name || sender;
        setReceipt({ ...res, member: { ...res.member, name } });
      }
      setPaid("");
      setDiscount("");
    } catch (err) {
      notifyError(err);
    }
  };

  return (
    <div className="page-shell page-narrow">
      <PageHeader title="মাসিক চাঁদা জমা" subtitle="সদস্যের প্রদানকৃত মাসিক চাঁদা হালনাগাদ করুন" />
      <form onSubmit={submit} className="surface-card space-y-6 p-5 sm:p-6">
        <label className="field">
          <span className="field-label">সদস্য</span>
          <select value={sender} onChange={(e) => setSender(e.target.value)} className="input-rbc">
            <option value="">নাম নির্বাচন করুন</option>
            {members.map((m) => (
              <option key={m._id} value={m.email}>
                {m.name || m.email}
              </option>
            ))}
          </select>
        </label>
        <div className="field">
          <span className="field-label">প্রতি মাসের চাঁদা</span>
          <div className="segmented grid-cols-4">
            {RATES.map((r) => (
              <button key={r} type="button" aria-pressed={rate === r} onClick={() => setRate(r)}>
                {taka(r)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <AmountInput name="paid" label="জমার পরিমাণ" value={paid} onChange={setPaid} hint={payMonths ? `${bn(payMonths)} মাসের চাঁদা` : "বাংলা বা ইংরেজি সংখ্যা লেখা যাবে"} />
          <div className="field">
            <label className="field-label" htmlFor="discount">ছাড়ের পরিমাণ (ঐচ্ছিক)</label>
            <input id="discount" inputMode="decimal" value={discount} onChange={(e) => setDiscount(e.target.value.replace(/[^0-9০-৯.,]/g, ""))} className="input-rbc text-lg font-semibold tabular-nums" placeholder="0" />
            <span className="field-hint">{discountMonths ? `${bn(discountMonths)} মাস ছাড়` : "ছাড় না থাকলে খালি রাখুন"}</span>
          </div>
        </div>
        <button type="submit" disabled={isLoading} className="btn-gredient disabled:opacity-60">
          {isLoading ? "সংরক্ষণ হচ্ছে…" : "চাঁদা সংরক্ষণ করুন"}
        </button>
        <p className="field-hint text-center">সংরক্ষণের পর রশিদ তৈরির অপশন নিজে থেকেই আসবে।</p>
      </form>
      {receipt && <ReceiptModal receipt={receipt} receiverName={user?.displayName} onClose={() => setReceipt(null)} />}
    </div>
  );
};

export default isAdmin(MonthCadaForm);
