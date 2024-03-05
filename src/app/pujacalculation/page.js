import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
import DataFetching from "@/Components/lib/TimeBasedDataFetching";
import Image from "next/image";

const page = async () => {
  const res = await DataFetching("https://rbc-server.vercel.app/puja/parbon");
  return (
    <div>
      <DateTimeHtml />
      <Navbar />
      <div className="max-w-7xl mx-auto min-h-screen">
        {res?.map((item) => {
          return (
            <div
              key={item?._id}
              className="grid md:grid-cols-3 gird-cols-1 gap-6 my-8"
            >
              <div className="p-4 rounded-xl shadow-xl border">
                <div>Hellow</div>
              </div>

              <div className="p-4 rounded-xl shadow-xl">
                <div>Hellow</div>
              </div>
              <div className="p-4 rounded-xl shadow-xl">
                <div>Hellow</div>
              </div>
            </div>
          );
        })}
      </div>
      <Footer />
    </div>
  );
};

export default page;
