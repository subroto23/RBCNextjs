"use client";
import { useRef, useState } from "react";
import isAdmin from "@/middleware/isAdmin";
import { uploadImage } from "@/lib/api";
import { confirmAction, notifyError, notifySuccess } from "@/Components/ui/feedback";
import SmartImage, { unwrapImageUrl } from "@/Components/ui/SmartImage";
import Icon from "@/Components/Icon/Icon";
import PageHeader from "@/Components/ui/PageHeader";
import Skeleton from "@/Components/ui/Skeleton";
import EmptyState from "@/Components/ui/EmptyState";
import { useAddBannerUrlMutation, useBannerUrlDeleteMutation, useGetAllBanersQuery } from "@/redux/services/bannerImage/bannerImageSlice";
import { useAddTopAppsBannerMutation, useAppsTopbannerUrlDeleteMutation, useGetAllAppsBanersQuery } from "@/redux/services/bannerImage/appsTopBanner";
import {
  useAddBottomAppsBannerMutation,
  useAppsBottombannerUrlDeleteMutation,
  useGetAllBottomAppsBanersQuery,
} from "@/redux/services/bannerImage/appsBottomBannerApi";

const KINDS = [
  { key: "web", label: "ওয়েবসাইট হিরো", hint: "প্রস্তাবিত মাপ ১৯২০ × ৮২০ (২১:৯)। পুরো ছবিই দেখানো হবে, কাটবে না।", ratio: "aspect-[21/9]", useList: useGetAllBanersQuery, useAdd: useAddBannerUrlMutation, useDelete: useBannerUrlDeleteMutation },
  { key: "top", label: "অ্যাপ টপ ব্যানার", hint: "প্রস্তাবিত মাপ ১২৮০ × ৬৪০ (২:১)।", ratio: "aspect-[2/1]", useList: useGetAllAppsBanersQuery, useAdd: useAddTopAppsBannerMutation, useDelete: useAppsTopbannerUrlDeleteMutation },
  { key: "bottom", label: "অ্যাপ বটম ব্যানার", hint: "প্রস্তাবিত মাপ ১২৮০ × ৬৪০ (২:১)।", ratio: "aspect-[2/1]", useList: useGetAllBottomAppsBanersQuery, useAdd: useAddBottomAppsBannerMutation, useDelete: useAppsBottombannerUrlDeleteMutation },
];

const asList = (data) => (Array.isArray(data) ? data : Array.isArray(data?.payload) ? data.payload : Array.isArray(data?.data) ? data.data : []);

const BannerPanel = ({ kind }) => {
  const { data, isLoading, isError } = kind.useList();
  const [addBanner, { isLoading: saving }] = kind.useAdd();
  const [deleteBanner] = kind.useDelete();
  const [title, setTitle] = useState("");
  const [mode, setMode] = useState("upload");
  const [link, setLink] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const banners = asList(data);
  const busy = saving || uploading;

  const pickFile = (f) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) return notifyError(null, "শুধু ছবি (JPG, PNG, WEBP) নির্বাচন করুন");
    if (f.size > 25 * 1024 * 1024) return notifyError(null, "ছবির সাইজ ২৫ MB এর কম হতে হবে");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const reset = () => {
    setTitle("");
    setLink("");
    setFile(null);
    setPreview("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      let url = unwrapImageUrl(link.trim());
      if (mode === "upload") {
        if (!file) return notifyError(null, "একটি ছবি নির্বাচন করুন");
        setUploading(true);
        url = (await uploadImage(file)).displayUrl;
      } else if (!/^https?:\/\//i.test(url)) {
        return notifyError(null, "সঠিক ছবির লিংক দিন (https:// দিয়ে শুরু)");
      }
      await addBanner({ title: title.trim() || kind.label, url }).unwrap();
      reset();
      notifySuccess("ব্যানার যুক্ত হয়েছে");
    } catch (err) {
      notifyError(err);
    } finally {
      setUploading(false);
    }
  };

  const remove = async (b) => {
    const ok = await confirmAction({ title: "ব্যানারটি মুছবেন?", text: "একবার মুছে ফেললে আর ফিরে পাবেন না।", confirmText: "হ্যাঁ, মুছুন" });
    if (!ok) return;
    try {
      await deleteBanner(b._id).unwrap();
      notifySuccess("ব্যানার মুছে ফেলা হয়েছে");
    } catch (err) {
      notifyError(err);
    }
  };

  const shown = mode === "upload" ? preview : link.trim();

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <form onSubmit={submit} className="surface-card space-y-4 p-5 lg:col-span-2">
        <h2 className="card-title">নতুন ব্যানার</h2>
        <label className="field">
          <span className="field-label">শিরোনাম (ঐচ্ছিক)</span>
          <input className="input-rbc" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="যেমন: দুর্গাপূজা ২০২৬" />
        </label>

        <div className="segmented grid-cols-2">
          {[
            ["upload", "ডিভাইস থেকে আপলোড"],
            ["link", "লিংক দিন"],
          ].map(([key, label]) => (
            <button key={key} type="button" onClick={() => setMode(key)} className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${mode === key ? "bg-[rgb(var(--surface))] text-[rgb(var(--brand))] shadow-sm" : "text-muted"}`}>
              {label}
            </button>
          ))}
        </div>

        {mode === "upload" ? (
          <label
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[rgb(var(--line))] p-6 text-center text-sm text-muted transition hover:border-[rgb(var(--brand))]"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              pickFile(e.dataTransfer.files?.[0]);
            }}
          >
            <Icon name="upload" size={26} />
            <span>{file ? file.name : "ছবি টেনে আনুন অথবা ক্লিক করে নির্বাচন করুন"}</span>
            <input ref={fileRef} type="file" accept="image/*" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
          </label>
        ) : (
          <label className="field">
            <span className="field-label">ছবির লিংক</span>
            <input className="input-rbc" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://i.ibb.co/....jpg" inputMode="url" />
          </label>
        )}
        <p className="field-hint">{kind.hint}</p>

        {shown && (
          <div className={`relative ${kind.ratio} overflow-hidden rounded-xl bg-[rgb(var(--ink)/0.06)]`}>
            <SmartImage src={shown} alt="প্রিভিউ" fill unoptimized className="object-contain" fallbackLabel="ছবিটি লোড হচ্ছে না — লিংক যাচাই করুন" />
          </div>
        )}

        <button type="submit" disabled={busy} className="btn-gredient disabled:opacity-60">
          {uploading ? "আপলোড হচ্ছে…" : saving ? "সংরক্ষণ হচ্ছে…" : "ব্যানার যুক্ত করুন"}
        </button>
      </form>

      <div className="lg:col-span-3">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="card-title">বর্তমান ব্যানার</h2>
          <span className="chip chip-muted">{banners.length} টি</span>
        </div>
        {isLoading ? (
          <Skeleton rows={3} />
        ) : isError ? (
          <EmptyState title="ব্যানার লোড করা যায়নি" />
        ) : !banners.length ? (
          <EmptyState title="এখনো কোনো ব্যানার নেই" />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {banners.map((b) => (
              <li key={b._id} className="surface-card overflow-hidden">
                <div className={`relative ${kind.ratio} bg-[rgb(var(--ink)/0.06)]`}>
                  <SmartImage src={b.url} alt={b.title || ""} fill sizes="(max-width: 640px) 100vw, 360px" className="object-contain" />
                </div>
                <div className="flex items-center justify-between gap-2 p-3">
                  <p className="truncate text-sm font-semibold">{b.title || "শিরোনামহীন"}</p>
                  <button type="button" onClick={() => remove(b)} className="btn-icon text-[rgb(var(--danger))]" aria-label="মুছুন">
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const BannerManager = () => {
  const [tab, setTab] = useState(KINDS[0].key);
  const kind = KINDS.find((k) => k.key === tab);
  return (
    <div className="page-shell">
      <PageHeader title="ব্যানার ব্যবস্থাপনা" subtitle="ওয়েবসাইট ও মোবাইল অ্যাপের ব্যানার এক জায়গা থেকে যুক্ত বা মুছুন।" />
      <div role="tablist" className="tabs-rbc mb-6">
        {KINDS.map((k) => (
          <button key={k.key} role="tab" type="button" aria-selected={tab === k.key} onClick={() => setTab(k.key)} className="tab-rbc">
            <Icon name="image" size={16} /> {k.label}
          </button>
        ))}
      </div>
      {/* key remounts the panel so each tab uses its own hooks and form state */}
      <BannerPanel key={kind.key} kind={kind} />
    </div>
  );
};

export default isAdmin(BannerManager);
