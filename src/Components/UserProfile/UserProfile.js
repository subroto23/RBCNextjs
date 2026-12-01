"use client";
import { useContext, useState } from "react";
import Link from "next/link";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { dbStorage } from "../Config/FirebaseConfig";
import isAuth from "@/middleware/isAuth";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import UseSingleUserCada from "../utils/SingleUserCada";
import SmartImage from "../ui/SmartImage";
import PageHeader from "../ui/PageHeader";
import Icon from "../Icon/Icon";
import { bn, taka } from "../ui/format";
import { notifyError, notifySuccess } from "../ui/feedback";
import { ROLE_LABELS } from "@/app/dashboard/navigation";

const UserProfile = () => {
  const { user, handleUpdateUser } = useContext(AuthContext);
  const { data } = useGetSingleUserQuery(undefined, { skip: !user });
  const dueMonths = UseSingleUserCada();
  const [name, setName] = useState(user?.displayName || "");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);

  const role = data?.role || "user";
  const photo = preview || user?.photoURL;
  const initial = (user?.displayName || user?.email || "?").slice(0, 1).toUpperCase();

  const save = async (e) => {
    e.preventDefault();
    if (!name.trim()) return notifyError(null, "নাম লিখুন");
    setBusy(true);
    try {
      let photoUrl = user?.photoURL || null;
      if (file) {
        const fileRef = ref(dbStorage, `${user.uid}.jpg`);
        await uploadBytes(fileRef, file);
        photoUrl = await getDownloadURL(fileRef);
      }
      await handleUpdateUser(name.trim(), photoUrl);
      setFile(null);
      notifySuccess("প্রোফাইল আপডেট হয়েছে");
    } catch (err) {
      notifyError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page-shell page-narrow">
      <PageHeader title="প্রোফাইল" subtitle="আপনার অ্যাকাউন্টের তথ্য" />
      <div className="grid gap-6 md:grid-cols-5">
        <section className="surface-card flex flex-col items-center p-6 text-center md:col-span-2">
          <div className="relative h-28 w-28 overflow-hidden rounded-full ring-4 ring-[rgb(var(--brand)/0.15)]">
            {photo ? (
              <SmartImage src={photo} alt="" fill sizes="112px" unoptimized={Boolean(preview)} className="object-cover" fallbackLabel={initial} />
            ) : (
              <span className="grid h-full w-full place-items-center bg-[rgb(var(--brand)/0.1)] text-4xl font-bold text-[rgb(var(--brand))]">{initial}</span>
            )}
          </div>
          <p className="mt-4 text-xl font-bold">{user?.displayName || "সদস্য"}</p>
          <p className="mt-1 break-all text-sm text-muted">{user?.email}</p>
          <span className="chip chip-accent mt-3">{ROLE_LABELS[role] || role}</span>
          {role === "rbc" ? (
            <Link href="/dashboard/dues-center?tab=my" className="mt-6 w-full rounded-2xl border border-[rgb(var(--line))] p-4 text-left transition hover:border-[rgb(var(--brand)/0.4)]">
              <p className="text-xs text-muted">মাসিক চাঁদা</p>
              <p className={`mt-1 font-bold ${dueMonths > 0 ? "text-[rgb(var(--danger))]" : "text-[rgb(var(--success))]"}`}>
                {dueMonths > 0 ? `${bn(dueMonths)} মাস বকেয়া · ${taka(dueMonths * 50)}` : "কোনো বকেয়া নেই"}
              </p>
            </Link>
          ) : null}
        </section>

        <form onSubmit={save} className="surface-card space-y-5 p-6 md:col-span-3">
          <h2 className="card-title">তথ্য পরিবর্তন</h2>
          <label className="field">
            <span className="field-label">নাম</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="input-rbc" />
          </label>
          <label className="field">
            <span className="field-label">ই-মেইল</span>
            <input value={user?.email || ""} disabled className="input-rbc opacity-70" />
          </label>
          <div className="field">
            <span className="field-label">প্রোফাইল ছবি</span>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-[rgb(var(--line))] px-4 py-3 text-sm text-muted transition hover:border-[rgb(var(--brand))]">
              <Icon name="upload" />
              {file ? file.name : "নতুন ছবি নির্বাচন করুন"}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  if (f.size > 5 * 1024 * 1024) return notifyError(null, "ছবির সাইজ ৫ MB এর কম হতে হবে");
                  setFile(f);
                  setPreview(URL.createObjectURL(f));
                }}
              />
            </label>
          </div>
          <button type="submit" disabled={busy} className="btn-gredient disabled:opacity-60">
            {busy ? "সংরক্ষণ হচ্ছে…" : "সংরক্ষণ করুন"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default isAuth(UserProfile);
