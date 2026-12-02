import PujaCada from "@/Components/PujaCada/PujaCada";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";

export const metadata = { title: "পূজার প্রণামী", robots: { index: false, follow: false } };

const page = () => {
  return (
    <div>
      <Navbar />
      <PujaCada />
      <Footer />
    </div>
  );
};

export default page;
