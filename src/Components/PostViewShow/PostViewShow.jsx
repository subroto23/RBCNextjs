import Image from "next/image";
const NewsViews = () => {
  //   const newsData = useLoaderData();
  //   const { createdBy, title, date, details, image } =
  //     newsData.payload.newsDetails;
  //   const DateTime = date.slice(0, 10);
  return (
      <div
        data-aos="flip-up"
        className="max-w-6xl pb-12 mx-auto px-4  text-justify"
      >
        <h1 className="text-primary underline mt-6 mb-2 md:text-3xl text-lg">
          খবর
        </h1>
        <p className="text-xs text-gray-400">তারিখঃ {DateTime}</p>
        <small className="text-sm text-gray-400">প্রতিবেদকঃ {createdBy}</small>
        <h1 className="md:text-2xl text-lg mb-8">{title}</h1>
        <figure className="flex flex-col items-center">
          <Image
            className="rounded-md object-cover"
            src={image}
            alt="Random Image"
            widht={1092}
            height={1092}
          />
          <figcaption className="text-xs text-center mb-2 mt-3">
            ছবি সংগ্রহ করেছেনঃ {createdBy}
          </figcaption>
        </figure>
        <div
          dangerouslySetInnerHTML={{ __html: details }}
          className="my-6 text-3xl leading-normal"
        ></div>
      </div>
  );
};

export default NewsViews;
