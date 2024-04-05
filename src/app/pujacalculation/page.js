import PujaCalculationView from "@/Components/PujaCalculationView/PujaCalculationView";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
import DataFetching from "@/Components/lib/TimeBasedDataFetching";

const page = async () => {
  const res = await DataFetching("https://rbc-server.vercel.app/puja/parbon");
  return (
    <div>
      <DateTimeHtml />
      <Navbar />
      <div className="grid md:grid-cols-3 grid-cols-1 gap-2 mt-3 mb-6 max-w-7xl mx-auto px-2">
        {res?.map((item) => (
          <PujaCalculationView key={item._id} item={item} />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default page;
