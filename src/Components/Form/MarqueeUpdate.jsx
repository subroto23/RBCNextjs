"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import isAdmin from "@/middleware/isAdmin";
import { useMarqueeIdBasedQuery, useMarqueeUpdateMutation } from "@/redux/services/marqueApi/marqueApiSlice";
import PageHeader from "../ui/PageHeader";
import Skeleton from "../ui/Skeleton";
import { notifyError, notifySuccess } from "../ui/feedback";

const Form = ({ id, initial }) => {
  const [title, setTitle] = useState(initial);
  const [updateData, { isLoading }] = useMarqueeUpdateMutation();
  const router = useRouter();
  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return notifyError(null, "টাইটেল লিখুন");
    try {
      await updateData({ id, title: title.trim() }).unwrap();
      notifySuccess("টাইটেল আপডেট হয়েছে");
      router.push("/dashboard/content?tab=titles");
    } catch (err) {
      notifyError(err);
    }
  };
  return (
    <form onSubmit={submit} className="surface-card space-y-5 p-5">
      <label className="field">
        <span className="field-label">টাইটেল</span>
        <textarea value={title} onChange={(e) => setTitle(e.target.value)} rows={3} className="input-rbc" />
      </label>
      <button type="submit" disabled={isLoading} className="btn-gredient disabled:opacity-60">
        {isLoading ? "আপডেট হচ্ছে…" : "আপডেট করুন"}
      </button>
    </form>
  );
};

const MarqueeUpdate = ({ id }) => {
  const { data, isLoading } = useMarqueeIdBasedQuery(id);
  return (
    <div className="page-shell page-narrow">
      <PageHeader title="টাইটেল সম্পাদনা" backHref="/dashboard/content?tab=titles" />
      {isLoading ? <Skeleton rows={2} /> : <Form key={id} id={id} initial={data?.payload?.dataValue?.title || ""} />}
    </div>
  );
};

export default isAdmin(MarqueeUpdate);
