"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const DISMISS_KEY = "rbc-install-dismissed";
const DISMISS_DAYS = 14;
const HIDDEN_ON = /^\/(login|signup|reset-password|offline)(\/|$)/;

const isStandalone = () =>
  typeof window !== "undefined" && (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true);
const isIos = () => typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
const recentlyDismissed = () => {
  try {
    return Date.now() - Number(localStorage.getItem(DISMISS_KEY) || 0) < DISMISS_DAYS * 86400000;
  } catch {
    return false;
  }
};

const Card = ({ children, onClose }) => (
  <div
    role="dialog"
    aria-label="অ্যাপ"
    className="fixed inset-x-3 bottom-14 z-[75] mx-auto max-w-md rounded-2xl border border-[rgb(var(--line))] bg-[rgb(var(--surface))] p-4 shadow-2xl sm:inset-x-auto sm:right-5"
  >
    <button type="button" onClick={onClose} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-[rgb(var(--ink)/0.06)]" aria-label="বন্ধ করুন">
      ✕
    </button>
    <div className="flex gap-3 pr-6">
      <Image src="/icons/icon-192.png" alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-xl" />
      <div className="min-w-0">{children}</div>
    </div>
  </div>
);

/**
 * Registers the service worker and offers "install as app" and
 * "new version available" prompts.
 */
const PwaSetup = () => {
  const pathname = usePathname() || "/";
  const deferred = useRef(null);
  const [install, setInstall] = useState(null); // "prompt" | "ios" | null
  const [update, setUpdate] = useState(null); // waiting ServiceWorker

  // Service worker (production only, so development never serves stale files).
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return undefined;
    let reloading = false;
    const onControllerChange = () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

    const watch = (reg) => {
      if (reg.waiting && navigator.serviceWorker.controller) setUpdate(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const sw = reg.installing;
        sw?.addEventListener("statechange", () => {
          if (sw.state === "installed" && navigator.serviceWorker.controller) setUpdate(sw);
        });
      });
    };
    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((reg) => {
        watch(reg);
        // Look for a new version when the app comes back to the foreground.
        const check = () => document.visibilityState === "visible" && reg.update().catch(() => {});
        document.addEventListener("visibilitychange", check);
      })
      .catch(() => {});
    return () => navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
  }, []);

  // Install prompt.
  useEffect(() => {
    if (isStandalone() || recentlyDismissed()) return undefined;
    const onPrompt = (e) => {
      e.preventDefault();
      deferred.current = e;
      setInstall("prompt");
    };
    const onInstalled = () => setInstall(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    // iPhone/iPad Safari has no install prompt: show how to add it instead.
    const t = isIos() ? setTimeout(() => setInstall("ios"), 4000) : null;
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      if (t) clearTimeout(t);
    };
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
    setInstall(null);
  };
  const doInstall = async () => {
    const e = deferred.current;
    if (!e) return;
    e.prompt();
    const choice = await e.userChoice.catch(() => null);
    deferred.current = null;
    if (choice?.outcome !== "accepted") dismiss();
    else setInstall(null);
  };

  if (update) {
    return (
      <Card onClose={() => setUpdate(null)}>
        <p className="font-semibold">নতুন সংস্করণ এসেছে</p>
        <p className="mt-0.5 text-sm text-muted">সর্বশেষ পরিবর্তনগুলো দেখতে আপডেট করুন।</p>
        <button type="button" onClick={() => update.postMessage("SKIP_WAITING")} className="btn-rbc mt-3 !py-2">
          আপডেট করুন
        </button>
      </Card>
    );
  }

  if (!install || HIDDEN_ON.test(pathname)) return null;

  return (
    <Card onClose={dismiss}>
      <p className="font-semibold">রূপসী বাংলা ক্লাব অ্যাপ</p>
      {install === "prompt" ? (
        <>
          <p className="mt-0.5 text-sm text-muted">হোম স্ক্রিনে যোগ করুন — দ্রুত খুলবে, অফলাইনেও আগে দেখা পেজ পড়া যাবে।</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={doInstall} className="btn-rbc !py-2">
              ইনস্টল করুন
            </button>
            <button type="button" onClick={dismiss} className="btn-soft !py-2">
              পরে
            </button>
          </div>
        </>
      ) : (
        <p className="mt-0.5 text-sm text-muted">
          হোম স্ক্রিনে যোগ করতে নিচের <b>Share</b> (⬆︎) বাটনে চাপুন, তারপর <b>Add to Home Screen</b> বেছে নিন।
        </p>
      )}
    </Card>
  );
};

export default PwaSetup;
