import { SITE, siteUrl } from "@/config/site";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import UpcommingEvent from "@/Components/UpcommingEvent/UpcommingEvent";
export async function generateMetadata({ params }) {
  return {
    title: "উৎসবের তালিকা — কখন কি অনুষ্ঠান দেখে নিন একপলকে",
    alternates: { canonical: "/upcomming" },
    description:
      "এই বছরের অনুষ্ঠানসমূহের তালিকা।বছরের শুরু থেকে শেষ দেখে নিন এক পলকে।",
    openGraph: {
      title:
        "কখন কি অনুষ্ঠান দেখে নিন একপলকে || উৎসব মানেই আনন্দ,উৎসব মানেই হাসিখুশি থাকা",
      description:
        "এই বছরের অনুষ্ঠানসমূহের তালিকা।বছরের শুরু থেকে শেষ দেখে নিন এক পলকে",
      url: siteUrl("/upcomming"),
      siteName: SITE.name,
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
export const revalidate = 3600; // safety net; content changes revalidate on demand

const page = () => {
  return (
    <div>
      <UpcommingEvent />
    </div>
  );
};

export default page;
