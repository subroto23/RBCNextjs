import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
import UpcommingEvent from "@/Components/UpcommingEvent/UpcommingEvent";
export async function generateMetadata({ params }) {
  return {
    title: "কখন কি অনুষ্ঠান দেখে নিন একপলকে || উৎসব মানেই আনন্দ",
    description:
      "এই বছরের অনুষ্ঠানসমূহের তালিকা।বছরের শুরু থেকে শেষ দেখে নিন এক পলকে।",
    openGraph: {
      title:
        "কখন কি অনুষ্ঠান দেখে নিন একপলকে || উৎসব মানেই আনন্দ,উৎসব মানেই হাসিখুশি থাকা",
      description:
        "এই বছরের অনুষ্ঠানসমূহের তালিকা।বছরের শুরু থেকে শেষ দেখে নিন এক পলকে",
      url: "https://rbcweb.vercel.app/",
      siteName: "রূপসী বাংলা ক্লাব",
      images: [
        {
          url: "https://i.ibb.co/yVrLzhh/download.png",
          width: 800,
          height: 600,
        },
        {
          url: "https://i.ibb.co/yVrLzhh/download.png",
          width: 1800,
          height: 1600,
          alt: "random image",
        },
      ],
      locale: "en_bd",
      type: "website",
    },
  };
}
const page = () => {
  return (
    <div>
      <DateTimeHtml />
      <Navbar />
      <UpcommingEvent />
      <Footer />
    </div>
  );
};

export default page;
