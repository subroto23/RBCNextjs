"use client";
import { useContext, useState } from "react";
import Link from "next/link";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import AuthShell, { Alert, authError } from "@/Components/site/AuthShell";

const ResetPassword = () => {
  const { handleResetPassword } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const email = e.currentTarget.email.value.trim();
    setError("");
    setDone("");
    setBusy(true);
    try {
      await handleResetPassword(email);
      setDone(`${email} ঠিকানায় পাসওয়ার্ড পুনরুদ্ধারের লিংক পাঠানো হয়েছে। ইনবক্স (এবং স্প্যাম ফোল্ডার) দেখুন।`);
    } catch (err) {
      setError(authError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="পাসওয়ার্ড পুনরুদ্ধার"
      subtitle="অ্যাকাউন্টের ই-মেইল ঠিকানা দিন। নতুন পাসওয়ার্ড সেট করার লিংক পাঠানো হবে।"
      footer={
        <Link href="/login" className="font-semibold text-[rgb(var(--brand))] hover:underline">
          লগইন পেজে ফিরে যান
        </Link>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <label className="field">
          <span className="field-label">ই-মেইল ঠিকানা</span>
          <input name="email" type="email" required autoComplete="email" className="input-rbc" placeholder="name@example.com" />
        </label>
        <Alert>{error}</Alert>
        <Alert tone="success">{done}</Alert>
        <button type="submit" disabled={busy} className="btn-gredient">
          {busy ? "পাঠানো হচ্ছে…" : "পুনরুদ্ধার লিংক পাঠান"}
        </button>
      </form>
    </AuthShell>
  );
};

export default ResetPassword;
