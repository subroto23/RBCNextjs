"use client";
import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import AuthShell, { Alert, Divider, GoogleButton, authError } from "@/Components/site/AuthShell";

const LogInForm = () => {
  const { user, loading, LogInFirebaseUser, handleGLogin } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const router = useRouter();

  // Already signed in (or just signed in): go to the dashboard.
  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [loading, user, router]);

  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    if (password.length < 6) return setError("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে");
    setError("");
    setBusy(true);
    try {
      await LogInFirebaseUser(email, password);
    } catch (err) {
      setError(authError(err));
      setBusy(false);
    }
  };

  const google = async () => {
    setError("");
    setBusy(true);
    try {
      await handleGLogin();
    } catch (err) {
      setError(authError(err));
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="স্বাগতম"
      subtitle="আপনার অ্যাকাউন্টে লগইন করুন"
      footer={
        <>
          এখনো অ্যাকাউন্ট নেই?{" "}
          <Link href="/signup" className="font-semibold text-[rgb(var(--brand))] hover:underline">
            নতুন অ্যাকাউন্ট খুলুন
          </Link>
        </>
      }
    >
      <GoogleButton onClick={google} disabled={busy} />
      <Divider />
      <form onSubmit={submit} className="space-y-4" noValidate>
        <label className="field">
          <span className="field-label">ই-মেইল ঠিকানা</span>
          <input name="email" type="email" autoComplete="email" required className="input-rbc" placeholder="name@example.com" />
        </label>
        <label className="field">
          <span className="flex items-center justify-between">
            <span className="field-label">পাসওয়ার্ড</span>
            <Link href="/reset-password" className="text-xs font-semibold text-[rgb(var(--brand))] hover:underline">
              পাসওয়ার্ড ভুলে গেছেন?
            </Link>
          </span>
          <span className="relative block">
            <input name="password" type={show ? "text" : "password"} autoComplete="current-password" required minLength={6} className="input-rbc pr-20" placeholder="আপনার পাসওয়ার্ড" />
            <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted hover:text-[rgb(var(--ink))]">
              {show ? "লুকান" : "দেখুন"}
            </button>
          </span>
        </label>
        <Alert>{error}</Alert>
        <button type="submit" disabled={busy} className="btn-gredient">
          {busy ? "যাচাই করা হচ্ছে…" : "লগইন করুন"}
        </button>
      </form>
    </AuthShell>
  );
};

export default LogInForm;
