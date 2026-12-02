import SpandViewsTableClub from "@/Components/Table/SpendTableClub";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import Footer from "@/Components/Shared/Footer/Footer";

export const metadata = { robots: { index: false, follow: false } };

const page = () => (
  <>
    <Navbar />
    <main className="min-h-[60vh]">
      <SpandViewsTableClub />
    </main>
    <Footer />
  </>
);

export default page;
