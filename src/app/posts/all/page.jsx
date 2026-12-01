import { Posts } from "@/Components/Posts/Posts";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import Footer from "@/Components/Shared/Footer/Footer";

export const revalidate = 3600; // safety net; content changes revalidate on demand

export const metadata = {
  title: "সকল সংবাদ",
  description: "কাদিরদী গ্রাম ও রূপসী বাংলা ক্লাবের সকল সংবাদ ও প্রতিবেদন।",
  alternates: { canonical: "/posts/all" },
};

const page = () => (
  <>
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8 md:py-12">
      <h1 className="page-title mb-8">সকল সংবাদ</h1>
      <Posts />
    </main>
    <Footer />
  </>
);

export default page;
