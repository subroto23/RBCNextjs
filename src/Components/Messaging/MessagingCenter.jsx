"use client";
import { useState } from "react";
import isAdmin from "@/middleware/isAdmin";
import RichTextEditor from "@/Components/RichTextEditor/RichTextEditor";
import { useGetAllUsersQuery } from "@/redux/services/authUser/authUserSlice";
import {
  useAutoEventsSmsMutation,
  useAutometicMonthDueSmsMutation,
  usePostEventsSmsMutation,
  usePostMonthDueSmsMutation,
} from "@/redux/services/EmailSendApi/SendEmailAPi";
import { PushNotification } from "../utils/pushNotification";
import PageHeader from "../ui/PageHeader";
import Icon from "../Icon/Icon";
import { confirmAction, notifyError, notifySuccess } from "../ui/feedback";

const isEmptyHtml = (html) => !String(html || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim();

const PersonalEmail = () => {
  const { data } = useGetAllUsersQuery();
  const [send, { isLoading }] = usePostEventsSmsMutation();
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const users = Array.isArray(data) ? data.filter((u) => u.email) : [];

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !subject.trim() || isEmptyHtml(text)) return notifyError(null, "প্রাপক, বিষয় ও বার্তা লিখুন");
    try {
      await send({ email, subject: subject.trim(), text }).unwrap();
      setSubject("");
      setText("");
      notifySuccess("ই-মেইল পাঠানো হয়েছে");
    } catch (err) {
      notifyError(err);
    }
  };
  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="field">
        <span className="field-label">প্রাপক</span>
        <select value={email} onChange={(e) => setEmail(e.target.value)} className="input-rbc">
          <option value="">নির্বাচন করুন</option>
          {users.map((u) => (
            <option key={u._id || u.email} value={u.email}>
              {u.name ? `${u.name} — ${u.email}` : u.email}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="field-label">বিষয়</span>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} className="input-rbc" placeholder="ই-মেইলের বিষয়" />
      </label>
      <div className="field">
        <span className="field-label">বার্তা</span>
        <RichTextEditor value={text} onChange={setText} placeholder="ই-মেইল লিখুন" />
      </div>
      <button type="submit" disabled={isLoading} className="btn-gredient disabled:opacity-60">
        {isLoading ? "পাঠানো হচ্ছে…" : "ই-মেইল পাঠান"}
      </button>
    </form>
  );
};

const BroadcastEmail = () => {
  const [send, { isLoading }] = usePostMonthDueSmsMutation();
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || isEmptyHtml(text)) return notifyError(null, "বিষয় ও বার্তা লিখুন");
    if (!(await confirmAction({ title: "সবাইকে ই-মেইল পাঠাবেন?", text: "সব সদস্যের কাছে এই ই-মেইল যাবে।", confirmText: "হ্যাঁ, পাঠান", danger: false }))) return;
    try {
      await send({ subject: subject.trim(), text }).unwrap();
      setSubject("");
      setText("");
      notifySuccess("সবাইকে ই-মেইল পাঠানো হয়েছে");
    } catch (err) {
      notifyError(err);
    }
  };
  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="field">
        <span className="field-label">বিষয়</span>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} className="input-rbc" placeholder="ই-মেইলের বিষয়" />
      </label>
      <div className="field">
        <span className="field-label">বার্তা</span>
        <RichTextEditor value={text} onChange={setText} placeholder="ই-মেইল লিখুন" />
      </div>
      <button type="submit" disabled={isLoading} className="btn-gredient disabled:opacity-60">
        {isLoading ? "পাঠানো হচ্ছে…" : "সবাইকে পাঠান"}
      </button>
    </form>
  );
};

const Push = () => {
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const title = form.title.value.trim();
    if (!title) return notifyError(null, "শিরোনাম লিখুন");
    setBusy(true);
    try {
      await PushNotification(null, title, form.body.value.trim(), form.image.value.trim());
      form.reset();
      notifySuccess("নোটিফিকেশন পাঠানো হয়েছে");
    } catch (err) {
      notifyError(err);
    } finally {
      setBusy(false);
    }
  };
  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="field">
        <span className="field-label">শিরোনাম</span>
        <input name="title" className="input-rbc" placeholder="নোটিফিকেশনের শিরোনাম" />
      </label>
      <label className="field">
        <span className="field-label">বিস্তারিত</span>
        <textarea name="body" rows={3} className="input-rbc" placeholder="সংক্ষিপ্ত বার্তা" />
      </label>
      <label className="field">
        <span className="field-label">ছবির লিংক (ঐচ্ছিক)</span>
        <input name="image" inputMode="url" className="input-rbc" placeholder="https://…" />
      </label>
      <button type="submit" disabled={busy} className="btn-gredient disabled:opacity-60">
        {busy ? "পাঠানো হচ্ছে…" : "নোটিফিকেশন পাঠান"}
      </button>
    </form>
  );
};

const Automatic = () => {
  const [events, { isLoading: l1 }] = useAutoEventsSmsMutation();
  const [dues, { isLoading: l2 }] = useAutometicMonthDueSmsMutation();
  const run = (fn, title) => async () => {
    if (!(await confirmAction({ title, text: "সংশ্লিষ্ট সবার কাছে ই-মেইল যাবে।", confirmText: "হ্যাঁ, পাঠান", danger: false }))) return;
    try {
      await fn({}).unwrap();
      notifySuccess("ই-মেইল পাঠানো হয়েছে");
    } catch (err) {
      notifyError(err);
    }
  };
  const Card = ({ icon, title, text, onClick, busy }) => (
    <div className="flex flex-col gap-3 rounded-2xl border border-[rgb(var(--line))] p-5">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-[rgb(var(--brand)/0.1)] text-[rgb(var(--brand))]">
        <Icon name={icon} />
      </span>
      <p className="font-bold">{title}</p>
      <p className="flex-1 text-sm text-muted">{text}</p>
      <button type="button" onClick={onClick} disabled={busy} className="btn-soft disabled:opacity-60">
        {busy ? "পাঠানো হচ্ছে…" : "এখনই পাঠান"}
      </button>
    </div>
  );
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card icon="calendar" title="উৎসবের ই-মেইল" text="আসন্ন উৎসবের তথ্য সবাইকে স্বয়ংক্রিয়ভাবে পাঠানো হবে।" onClick={run(events, "উৎসবের ই-মেইল পাঠাবেন?")} busy={l1} />
      <Card icon="wallet" title="বকেয়ার ই-মেইল" text="যাদের মাসিক চাঁদা বকেয়া আছে, তাদের মনে করিয়ে দেওয়া হবে।" onClick={run(dues, "বকেয়ার ই-মেইল পাঠাবেন?")} busy={l2} />
    </div>
  );
};

const TABS = [
  ["personal", "ব্যক্তিগত ই-মেইল", "mail", PersonalEmail],
  ["broadcast", "সবার জন্য ই-মেইল", "users", BroadcastEmail],
  ["push", "পুশ নোটিফিকেশন", "phone", Push],
  ["auto", "অটোমেটিক", "history", Automatic],
];

const MessagingCenter = () => {
  const [tab, setTab] = useState("personal");
  const Panel = TABS.find((t) => t[0] === tab)[3];
  return (
    <div className="page-shell page-narrow">
      <PageHeader title="ই-মেইল ও নোটিফিকেশন" subtitle="সদস্যদের সাথে যোগাযোগ এক জায়গা থেকে" />
      <div role="tablist" className="tabs-rbc mb-5">
        {TABS.map(([key, label, icon]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)} className="tab-rbc">
            <Icon name={icon} size={16} /> {label}
          </button>
        ))}
      </div>
      <div className="surface-card p-5 sm:p-6">
        <Panel />
      </div>
    </div>
  );
};

export default isAdmin(MessagingCenter);
