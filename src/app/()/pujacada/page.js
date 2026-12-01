import { SITE, siteUrl } from "@/config/site";
import PujaCada from "@/Components/PujaCada/PujaCada";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import { API_URL } from "@/lib/apiUrl";

export async function generateMetadata() {
  const data = await fetch(`${API_URL}/title/heading`, { next: { revalidate: 300 } })
    .then((res) => (res.ok ? res.json() : null))
    .catch(() => null);
  const title = data?.payload?.[0]?.title || "পূজার প্রণামীর তালিকা";
  const details =
    "পূজার প্রণামীর ধার্য্যকৃত অর্থ এবং পরিশোধের অর্থের পরিমাণ দেখুন";
  return {
    title: title,
    description: details,
    openGraph: {
      title: title,
      description: details,
      url: siteUrl("/pujacada"),
      siteName: SITE.name,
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
      <Navbar />
      <PujaCada />
      <Footer />
    </div>
  );
};

export default page;
