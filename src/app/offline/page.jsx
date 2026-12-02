import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "ইন্টারনেট সংযোগ নেই", robots: { index: false, follow: false } };

// Shown by the service worker when there is no connection and the page was never saved.
const Offline = () => (
  <main className="grid min-h-screen place-items-center px-4 text-center">
    <div className="max-w-sm">
      <Image src="/Logo.jpg" alt="" width={72} height={72} className="mx-auto h-[72px] w-[72px] rounded-2xl bg-white object-contain shadow-soft" priority />
      <h1 className="page-title mt-6 after:mx-auto">ইন্টারনেট সংযোগ নেই</h1>
      <p className="mt-4 text-muted">এই পেজটি এখন খোলা যাচ্ছে না। সংযোগ ফিরে এলে আবার চেষ্টা করুন। আগে দেখা পেজগুলো অফলাইনেও খোলা যাবে।</p>
      <Link href="/" className="btn-rbc mt-6">
        হোম পেজে যান
      </Link>
    </div>
  </main>
);

export default Offline;
