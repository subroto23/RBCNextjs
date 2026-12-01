"use client";
import { useContext, useRef, useState } from "react";
import Link from "next/link";
import RichTextEditor from "@/Components/RichTextEditor/RichTextEditor";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { uploadImage } from "@/lib/api";
import { generateMetaImage } from "../utils/generateMetaImage";
import PageHeader from "../ui/PageHeader";
import SmartImage from "../ui/SmartImage";
import Icon from "../Icon/Icon";
import { notifyError, notifySuccess } from "../ui/feedback";

const AD_ACCOUNT = "rupashi.bangla.club@gmail.com";
const isEmptyHtml = (html) => !String(html || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim();

/**
 * Create or edit a news post.
 * onSave({ title, details, image?, metaImage? }) must return a promise.
 */
const PostEditor = ({ mode = "create", initial = {}, onSave, backHref = "/dashboard/content?tab=posts" }) => {
  const { user } = useContext(AuthContext);
  const [title, setTitle] = useState(initial.title || "");
  const [details, setDetails] = useState(initial.details || "");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(initial.image || "");
  const [ad, setAd] = useState("");
  const [step, setStep] = useState("");
  const fileRef = useRef(null);
  const busy = Boolean(step);

  const pick = (f) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) return notifyError(null, "শুধু ছবি নির্বাচন করুন");
    if (f.size > 10 * 1024 * 1024) return notifyError(null, "ছবির সাইজ ১০ MB এর কম হতে হবে");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return notifyError(null, "পোস্টের শিরোনাম লিখুন");
    if (isEmptyHtml(details)) return notifyError(null, "পোস্টের বিবরণ লিখুন");
    if (mode === "create" && !file) return notifyError(null, "একটি ছবি যুক্ত করুন");
    try {
      const payload = { title: title.trim(), details };
      if (file) {
        setStep("ছবি আপলোড হচ্ছে…");
        const uploaded = await uploadImage(file);
        payload.image = uploaded.displayUrl;
        payload.metaImage = await generateMetaImage(file, ad).catch(() => uploaded.displayUrl);
      }
      if (mode === "create") payload.createdBy = user?.displayName || "রূপসী বাংলা ক্লাব";
      setStep("সংরক্ষণ হচ্ছে…");
      await onSave(payload);
      notifySuccess(mode === "create" ? "পোস্ট প্রকাশিত হয়েছে" : "পোস্ট আপডেট হয়েছে");
      if (mode === "create") {
        setTitle("");
        setDetails("");
        setFile(null);
        setPreview("");
        setAd("");
        if (fileRef.current) fileRef.current.value = "";
      } else {
        setFile(null);
      }
    } catch (err) {
      notifyError(err);
    } finally {
      setStep("");
    }
  };

  return (
    <div className="page-shell">
      <PageHeader title={mode === "create" ? "নতুন পোস্ট" : "পোস্ট সম্পাদনা"} subtitle="শিরোনাম, ছবি ও বিবরণ দিয়ে সংবাদ প্রকাশ করুন" backHref={backHref} />
      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="surface-card space-y-5 p-5">
            <label className="field">
              <span className="field-label">শিরোনাম</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-rbc text-lg font-semibold" placeholder="পোস্টের শিরোনাম লিখুন" maxLength={200} />
            </label>
            <div className="field">
              <span className="field-label">বিবরণ</span>
              <RichTextEditor value={details} onChange={setDetails} />
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="surface-card space-y-3 p-5">
            <p className="field-label">প্রধান ছবি {mode === "edit" && <span className="text-xs font-normal text-muted">(পরিবর্তন ঐচ্ছিক)</span>}</p>
            <label
              className="relative block aspect-[16/10] cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-[rgb(var(--line))] transition hover:border-[rgb(var(--brand))]"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                pick(e.dataTransfer.files?.[0]);
              }}
            >
              {preview ? (
                <>
                  <SmartImage src={preview} alt="" aria-hidden fill unoptimized className="scale-110 object-cover opacity-60 blur-xl" fallbackLabel="" />
                  <SmartImage src={preview} alt="প্রধান ছবি" fill unoptimized className="object-contain" />
                  <span className="absolute inset-x-0 bottom-0 bg-black/55 py-2 text-center text-xs font-semibold text-white">ছবি পরিবর্তন করতে ক্লিক করুন</span>
                </>
              ) : (
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-muted">
                  <Icon name="upload" size={26} />
                  ছবি টেনে আনুন বা ক্লিক করুন
                </span>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
            </label>
          </div>

          {mode === "create" && user?.email === AD_ACCOUNT && (
            <div className="surface-card p-5">
              <label className="field">
                <span className="field-label">বিজ্ঞাপনের লেখা (শেয়ার ছবিতে দেখাবে)</span>
                <input value={ad} onChange={(e) => setAd(e.target.value)} className="input-rbc" placeholder="ঐচ্ছিক" />
              </label>
            </div>
          )}

          <div className="surface-card space-y-3 p-5 lg:sticky lg:top-6">
            <button type="submit" disabled={busy} className="btn-gredient disabled:opacity-60">
              {step || (mode === "create" ? "প্রকাশ করুন" : "আপডেট করুন")}
            </button>
            {initial.id && (
              <Link href={`/post/view/${initial.id}`} target="_blank" className="btn-soft w-full">
                <Icon name="arrowRight" size={16} /> সাইটে দেখুন
              </Link>
            )}
          </div>
        </aside>
      </form>
    </div>
  );
};

export default PostEditor;
