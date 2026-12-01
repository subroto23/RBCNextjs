"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon/Icon";

/** Centered card layout shared by login, signup and password reset. */
const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="flex min-h-screen flex-col bg-[rgb(var(--surface-2))] px-4 py-6">
    <div className="mx-auto flex w-full max-w-md justify-end">
      <Link href="/" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-[rgb(var(--brand))]">
        <Icon name="arrowLeft" size={16} /> ওয়েবসাইটে ফিরুন
      </Link>
    </div>
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
      <Link href="/" className="mx-auto mb-6 flex flex-col items-center gap-3" aria-label="রূপসী বাংলা ক্লাব — হোম">
        <Image src="/Logo.jpg" alt="" width={64} height={64} priority className="h-16 w-16 rounded-2xl bg-white object-contain shadow-soft ring-1 ring-black/5" />
        <span className="text-lg font-bold">রূপসী বাংলা ক্লাব</span>
      </Link>
      <div className="surface-card p-6 sm:p-8">
        <h1 className="page-title text-center after:mx-auto">{title}</h1>
        {subtitle && <p className="mt-3 text-center text-sm text-muted">{subtitle}</p>}
        <div className="mt-7">{children}</div>
      </div>
      {footer && <div className="mt-6 text-center text-sm text-muted">{footer}</div>}
    </main>
  </div>
);

export const Alert = ({ tone = "danger", children }) =>
  children ? (
    <p role="alert" className={`rounded-xl px-4 py-3 text-sm font-medium ${tone === "success" ? "chip-success" : "chip-danger"}`}>
      {children}
    </p>
  ) : null;

export const GoogleButton = ({ onClick, disabled, label = "Google অ্যাকাউন্ট দিয়ে চালিয়ে যান" }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="flex w-full items-center justify-center gap-3 rounded-xl border border-[rgb(var(--line))] bg-[rgb(var(--surface))] px-4 py-3 font-semibold transition hover:bg-[rgb(var(--ink)/0.04)] disabled:opacity-60"
  >
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
    {label}
  </button>
);

export const Divider = () => (
  <div className="my-6 flex items-center gap-3 text-xs text-muted">
    <span className="h-px flex-1 bg-[rgb(var(--line))]" /> অথবা ই-মেইল দিয়ে <span className="h-px flex-1 bg-[rgb(var(--line))]" />
  </div>
);

/** Turns Firebase error codes into Bangla messages. */
export const authError = (err) => {
  const code = err?.code || "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(code)) return "ই-মেইল অথবা পাসওয়ার্ড সঠিক নয়";
  if (/email-already-in-use/.test(code)) return "এই ই-মেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে";
  if (/invalid-email/.test(code)) return "সঠিক ই-মেইল লিখুন";
  if (/weak-password/.test(code)) return "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে";
  if (/too-many-requests/.test(code)) return "অনেকবার চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন";
  if (/popup-closed|cancelled-popup/.test(code)) return "";
  if (/network/.test(code)) return "ইন্টারনেট সংযোগ পরীক্ষা করুন";
  return "কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন";
};

export default AuthShell;
