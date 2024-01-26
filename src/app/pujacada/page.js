import PujaCada from "@/Components/PujaCada/PujaCada";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";

const page = () => {
  return (
    <div>
      <DateTimeHtml />
      <Navbar />
      <PujaCada />
      <Footer />
    </div>
  );
};

export default page;
