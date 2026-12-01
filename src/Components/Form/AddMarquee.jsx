"use client";
import { useState } from "react";
import isAdmin from "@/middleware/isAdmin";
import { useAddMarqueeMutation } from "@/redux/services/marqueApi/marqueApiSlice";
import PageHeader from "../ui/PageHeader";
import { notifyError, notifySuccess } from "../ui/feedback";

const AddMarquee = () => {
  const [addMarquee, { isLoading }] = useAddMarqueeMutation();
  const [title, setTitle] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return notifyError(null, "টাইটেল লিখুন");
    try {
      await addMarquee({ title: title.trim() }).unwrap();
      setTitle("");
      notifySuccess("টাইটেল যুক্ত হয়েছে");
    } catch (err) {
      notifyError(err);
    }
  };

  return (
    <div className="page-shell page-narrow">
      <PageHeader title="টাইটেল যুক্ত করুন" subtitle="নিচের স্ক্রলিং নিউজে যে লেখা দেখাবে" backHref="/dashboard/content?tab=titles" />
      <form onSubmit={submit} className="surface-card space-y-5 p-5">
        <label className="field">
          <span className="field-label">টাইটেল</span>
          <textarea value={title} onChange={(e) => setTitle(e.target.value)} rows={3} className="input-rbc" placeholder="টাইটেল লিখুন" />
        </label>
        <button type="submit" disabled={isLoading} className="btn-gredient disabled:opacity-60">
          {isLoading ? "যুক্ত হচ্ছে…" : "যুক্ত করুন"}
        </button>
      </form>
    </div>
  );
};

export default isAdmin(AddMarquee);
