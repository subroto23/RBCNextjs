import Link from "next/link";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import Footer from "@/Components/Shared/Footer/Footer";

export const metadata = { title: "পেজটি পাওয়া যায়নি || রূপসী বাংলা ক্লাব" };

const NotFound = () => (
  <>
    <Navbar />
    <main className="grid min-h-[60vh] place-items-center px-4 py-16 text-center">
      <div>
        <p className="bg-gradient-to-br from-[rgb(var(--brand))] to-[rgb(var(--accent))] bg-clip-text text-8xl font-bold text-transparent md:text-9xl">৪০৪</p>
        <h1 className="page-title mt-4">পেজটি পাওয়া যায়নি</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">আপনি যে পেজটি খুঁজছেন সেটি সরানো হয়েছে অথবা লিংকটি ভুল।</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-xl bg-[rgb(var(--brand-solid))] px-5 py-2.5 font-semibold text-white hover:opacity-90">
            হোম পেজে ফিরে যান
          </Link>
          <Link href="/posts/all" className="rounded-xl border border-[rgb(var(--line))] px-5 py-2.5 font-semibold hover:bg-[rgb(var(--ink)/0.05)]">
            সংবাদ পড়ুন
          </Link>
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default NotFound;
