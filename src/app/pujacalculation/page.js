import PujaCalculationList from "@/Components/PujaCalculationView/PujaCalculationView";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";

// Members only: the list is loaded in the browser after the login check.
const page = () => (
  <>
    <Navbar />
    <main className="page-shell">
      <h1 className="page-title">পূজার হিসাব</h1>
      <p className="mb-8 mt-3 text-sm text-muted">প্রতিটি পূজার আয়-ব্যয়ের পূর্ণ বিবরণ</p>
      <PujaCalculationList />
    </main>
    <Footer />
  </>
);

export default page;
