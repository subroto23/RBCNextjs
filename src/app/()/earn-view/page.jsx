import EarnTableClub from "@/Components/Table/EarnTableClub";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import Footer from "@/Components/Shared/Footer/Footer";

const page = () => (
  <>
    <Navbar />
    <main className="min-h-[60vh]">
      <EarnTableClub />
    </main>
    <Footer />
  </>
);

export default page;
