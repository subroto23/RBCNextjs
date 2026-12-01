import Link from "next/link";

const DashboardNotFound = () => (
  <div className="grid min-h-[70vh] place-items-center px-4 text-center">
    <div>
      <p className="text-7xl font-bold text-[rgb(var(--brand)/0.3)]">৪০৪</p>
      <h1 className="page-title mt-3">পেজটি পাওয়া যায়নি</h1>
      <p className="mt-2 text-muted">ড্যাশবোর্ডের এই অংশটি নেই অথবা সরানো হয়েছে।</p>
      <Link href="/dashboard" className="btn-soft mt-6">
        ড্যাশবোর্ডে ফিরে যান
      </Link>
    </div>
  </div>
);

export default DashboardNotFound;
