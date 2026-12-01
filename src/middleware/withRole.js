"use client";
import { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import PageSkeleton from "@/Components/ui/PageSkeleton";
import Icon from "@/Components/Icon/Icon";
import { resetRequestFailures } from "@/redux/baseQuery";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";

const AccessDenied = () => (
  <div className="grid min-h-[60vh] place-items-center px-4">
    <div className="surface-card max-w-md p-8 text-center">
      <p className="text-5xl">🔒</p>
      <h2 className="card-title mt-4">এই পাতাটি দেখার অনুমতি নেই</h2>
      <p className="mt-2 text-sm text-muted">
        আপনার অ্যাকাউন্টের রোল এই কাজের জন্য যথেষ্ট নয়। প্রয়োজনে অ্যাডমিনের সাথে যোগাযোগ করুন।
      </p>
      <Link href="/" className="btn-rbc mt-6">
        হোম পেজে যান
      </Link>
    </div>
  </div>
);

/**
 * Friendly error card shown inside the content area (never full screen).
 * "Retry" also clears remembered request failures, otherwise the request
 * breaker in baseQuery would keep answering from its 60-second pause.
 */
export const LoadFailed = ({ onRetry, title = "তথ্য লোড করা যায়নি" }) => {
  const [busy, setBusy] = useState(false);
  const offline = typeof navigator !== "undefined" && navigator.onLine === false;

  const retry = async () => {
    setBusy(true);
    resetRequestFailures();
    try {
      await onRetry?.();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-[60vh] place-items-center px-4 py-10">
      <div className="surface-card relative w-full max-w-lg overflow-hidden p-8 text-center sm:p-10">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[rgb(var(--brand)/0.12)] blur-3xl" />
        <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-[#f2b134]/25 to-[rgb(var(--brand)/0.15)] ring-1 ring-[rgb(var(--brand)/0.15)]">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-[#c2580f]" aria-hidden="true">
            {offline ? (
              <>
                <path d="M2 8.8a15 15 0 0 1 4.2-2.6M10.7 5.1A15 15 0 0 1 22 8.8M5 12.6a10 10 0 0 1 4-2M15.5 10.9A10 10 0 0 1 19 12.6M8.5 16.4a5 5 0 0 1 7 0" />
                <path d="M12 20h.01M2 2l20 20" />
              </>
            ) : (
              <>
                <rect x="3" y="4" width="18" height="7" rx="2" />
                <rect x="3" y="13" width="18" height="7" rx="2" />
                <path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h3" />
              </>
            )}
          </svg>
        </div>

        <h2 className="card-title relative mt-6">{title}</h2>
        <p className="relative mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          {offline
            ? "আপনার ডিভাইস এখন ইন্টারনেটে যুক্ত নেই। সংযোগ ফিরে এলে আবার চেষ্টা করুন।"
            : "সার্ভার থেকে উত্তর পাওয়া যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন, সমস্যা থাকলে অ্যাডমিনকে জানান।"}
        </p>

        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {onRetry && (
            <button type="button" onClick={retry} disabled={busy} className="btn-rbc w-full sm:w-auto">
              <span className={busy ? "animate-spin" : ""}>
                <Icon name="undo" size={16} />
              </span>
              {busy ? "চেষ্টা করা হচ্ছে…" : "আবার চেষ্টা করুন"}
            </button>
          )}
          <Link href="/" className="btn-ghost-rbc w-full sm:w-auto">
            <Icon name="home" size={16} /> হোম পেজ
          </Link>
        </div>

        <ul className="relative mt-8 space-y-2 border-t border-[rgb(var(--ink)/0.08)] pt-6 text-left text-xs text-muted">
          <li className="flex items-start gap-2"><Icon name="check" size={14} /> ইন্টারনেট সংযোগ চালু আছে কিনা দেখুন</li>
          <li className="flex items-start gap-2"><Icon name="check" size={14} /> লগআউট করে আবার লগইন করে দেখুন</li>
          <li className="flex items-start gap-2"><Icon name="check" size={14} /> কিছুক্ষণ পর পাতাটি আবার খুলুন</li>
        </ul>
      </div>
    </div>
  );
};

/**
 * withRole(["admin", "moderator"])(Component)
 * `roles = null` means any signed-in user.
 * The server enforces the same rules; this only decides what to render.
 */
const withRole = (roles) => (WrappedComponent) => {
  function Guarded(props) {
    const router = useRouter();
    const { user, loading } = useContext(AuthContext);
    const { data, isError, refetch } = useGetSingleUserQuery(undefined, { skip: !user });
    const settled = useRef(false);
    if (data || isError) settled.current = true;

    useEffect(() => {
      if (!loading && !user) router.replace("/login");
    }, [loading, user, router]);

    if (loading || (user && !settled.current)) return <PageSkeleton />;
    if (!user) return null;
    if (isError && !data) return <LoadFailed onRetry={refetch} />;
    if (roles && !roles.includes(data?.role)) return <AccessDenied />;
    return <WrappedComponent {...props} />;
  }
  Guarded.displayName = `withRole(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;
  return Guarded;
};

export const ROLE_GROUPS = {
  admin: ["admin"],
  adminOrModerator: ["admin", "moderator"],
  members: ["admin", "moderator", "rbc"],
  contributors: ["admin", "moderator", "rbc", "villagers"],
};

export default withRole;
