"use client";
import { useEffect } from "react";
import Link from "next/link";

/** Friendly fallback for render errors (used by the route error boundaries). */
const ErrorView = ({ error, reset, homeHref = "/" }) => {
  useEffect(() => {
    if (error) console.error(error);
  }, [error]);
  return (
    <div className="grid min-h-[60vh] place-items-center px-4 py-16 text-center">
      <div className="surface-card max-w-md p-8">
        <p className="text-5xl">😕</p>
        <h1 className="card-title mt-4">কিছু একটা সমস্যা হয়েছে</h1>
        <p className="mt-2 text-sm text-muted">পেজটি দেখাতে সমস্যা হয়েছে। আবার চেষ্টা করুন, সমস্যা থাকলে কিছুক্ষণ পর আসুন।</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {reset && (
            <button type="button" onClick={() => reset()} className="btn-rbc">
              আবার চেষ্টা করুন
            </button>
          )}
          <Link href={homeHref} className="btn-soft">
            {homeHref === "/" ? "হোম পেজে যান" : "ড্যাশবোর্ডে যান"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorView;
