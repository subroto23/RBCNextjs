import PujaCada from "@/Components/PujaCada/PujaCada";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";

export async function generateMetadata() {
  const res = await fetch("https://rbc-server.vercel.app/title/heading");
  const data = await res.json();
  const title = data?.payload[0]?.title || "পূজার প্রণামীর তালিকা";
  const details =
    "পূজার প্রণামীর ধার্য্যকৃত অর্থ এবং পরিশোধের অর্থের পরিমাণ দেখুন";
  return {
    title: title,
    description: details,
    openGraph: {
      title: title,
      description: details,
      url: "https://rupashi-bangla-club.vercel.app",
      siteName: "rendom Image",
      images: [
        {
          url: "https://i.postimg.cc/htqKY736/Beige-Simple-Summer-Bucket-List-Flyer.png",
          width: 800,
          height: 600,
          alt: "random image",
        },
        {
          url: "https://i.postimg.cc/htqKY736/Beige-Simple-Summer-Bucket-List-Flyer.png",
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
      <PujaCada />
      <Footer />
    </div>
  );
};

export default page;
