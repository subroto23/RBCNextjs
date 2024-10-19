import { Posts } from "@/Components/Posts/Posts";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
import IndividualDataFetch from "@/Components/lib/IndividualDataFetch";
import Image from "next/image";
import React from "react";

export async function generateMetadata({ params }) {
  const res = await IndividualDataFetch(
    `https://rbc-server.vercel.app/api/news/${params.id}`
  );
  const postData = res?.payload?.newsDetails;
  const { title, details, image, metaImage } = postData;
  return {
    title,
    description: "বিস্তারিত দেখুন...",
    openGraph: {
      title: title,
      description: "বিস্তারিত দেখুন...",
      url: "https://rupashi-bangla-club.vercel.app",
      siteName: "rendom Image",
      images: [
        {
          url: metaImage,
          width: 800,
          height: 600,
        },
        {
          url: metaImage,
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

const page = async ({ params }) => {
  const res = await IndividualDataFetch(
    `https://rbc-server.vercel.app/api/news/${params.id}`
  );
  const postData = res?.payload?.newsDetails;
  const { createdBy, title, date, details, image } = postData;
  const DateTime = date.slice(0, 10);

  return (
    <>
      <DateTimeHtml />
      <Navbar />
      <div data-aos="flip-up" className="max-w-6xl pb-12 mx-auto px-4 ">
        <h1 className="md:text-3xl text-lg my-4 font-bold mt-4 md:text-center">
          {title}
        </h1>
        <div className="flex gap-x-1 mb-4 md:justify-center">
          <p className="text-xs text-gray-400">তারিখঃ {DateTime}</p>
          <small className="text-sm text-gray-400">
            প্রতিবেদকঃ
            <span className="font-md">{createdBy || "রূপসী বাংলা ক্লাব"}</span>
          </small>
        </div>
        <figure className="flex flex-col items-center">
          <Image
            className="rounded-md object-cover"
            src={image}
            alt="Random Image"
            width={1092}
            height={1092}
          />
          <figcaption className="text-xs text-center mb-2 mt-3">
            ছবি সংগ্রহ করেছেনঃ {createdBy || "রূপসী বাংলা ক্লাব"}
          </figcaption>
        </figure>
        <div
          dangerouslySetInnerHTML={{ __html: details }}
          className="my-6 text-xl leading-normal text-justify"
        ></div>
      </div>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-center bg-blue-600 py-4 text-gray-200">
          আরো দেখুন
        </h1>
        <Posts />
      </div>
      <Footer />
    </>
  );
};

export default page;
