import PujaCalculationList from "@/Components/PujaCalculationView/PujaCalculationView";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import { API_URL } from "@/lib/apiUrl";

export const revalidate = 3600; // safety net; content changes revalidate on demand
export const metadata = { title: "পূজার হিসাব || রূপসী বাংলা ক্লাব" };

const getItems = async () => {
  try {
    const res = await fetch(`${API_URL}/puja/parbon`, { next: { revalidate: 3600, tags: ["puja"] } });
    const data = res.ok ? await res.json() : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const page = async () => {
  const items = await getItems();
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <h1 className="page-title">পূজার হিসাব</h1>
        <p className="mb-8 mt-3 text-sm text-muted">প্রতিটি পূজার আয়-ব্যয়ের পূর্ণ বিবরণ</p>
        <PujaCalculationList items={items} />
      </main>
      <Footer />
    </>
  );
};

export default page;
