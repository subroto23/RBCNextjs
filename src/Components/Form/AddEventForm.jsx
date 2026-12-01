"use client";
import { useState } from "react";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import { useAddEventPostMutation } from "@/redux/services/EventApi/EventAPiSlice";
import { PushNotification } from "../utils/pushNotification";
import PageHeader from "../ui/PageHeader";
import { notifyError, notifySuccess } from "../ui/feedback";
import { todayIso } from "../ui/format";

const EVENT_IMAGE = "https://i.ibb.co/KD9KhkT/Orange-Elegant-Ugadi-Instagram-Post.jpg";

const AddEvent = () => {
  const [addEvent] = useAddEventPostMutation();
  const [busy, setBusy] = useState(false);
  const [notify, setNotify] = useState(true);

  const submit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const title = String(form.get("title") || "").trim();
    const subtitle = String(form.get("subTitle") || "").trim();
    const date = String(form.get("date") || "");
    if (!title || !date) return notifyError(null, "শিরোনাম ও তারিখ দিন");
    setBusy(true);
    try {
      await addEvent({ title, subtitle, date }).unwrap();
      if (notify) await PushNotification(null, title, subtitle, EVENT_IMAGE).catch(() => {});
      formEl.reset();
      notifySuccess("উৎসব যুক্ত হয়েছে");
    } catch (err) {
      notifyError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page-shell page-narrow">
      <PageHeader title="উৎসব যুক্ত করুন" subtitle="নতুন উৎসব বা অনুষ্ঠান যুক্ত করুন — সবাই নোটিফিকেশন পাবে" backHref="/dashboard/content?tab=events" />
      <form onSubmit={submit} className="surface-card space-y-5 p-5">
        <label className="field">
          <span className="field-label">উৎসবের নাম</span>
          <input name="title" required className="input-rbc" placeholder="যেমন: দুর্গাপূজা" />
        </label>
        <label className="field">
          <span className="field-label">সংক্ষিপ্ত বিবরণ</span>
          <input name="subTitle" maxLength={60} className="input-rbc" placeholder="কোথায় / কোন বাড়িতে অনুষ্ঠান" />
        </label>
        <label className="field">
          <span className="field-label">তারিখ</span>
          <input name="date" type="date" min={todayIso()} required className="input-rbc" />
        </label>
        <label className="!my-0 flex items-center gap-3 text-sm">
          <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--brand))]" />
          সবাইকে পুশ নোটিফিকেশন পাঠান
        </label>
        <button type="submit" disabled={busy} className="btn-gredient disabled:opacity-60">
          {busy ? "যুক্ত হচ্ছে…" : "উৎসব যুক্ত করুন"}
        </button>
      </form>
    </div>
  );
};

export default isNotOnlyUser(AddEvent);
