"use client";
import Image from "next/image";
import Link from "next/link";

const Post = ({ postData }) => {
  return (
    <div data-aos="flip-left" className="relative bg-blend-overlay block mt-8">
      <Link href={`/news/views/${postData._id}`}>
        <div className="hover:brightness-150 hover:text-primary hover:contrast-100 relative">
          <div className=" relative">
            <Image
              className="w-full h-64 object-cover hover:rounded-xl"
              src={postData.image}
              width={2024}
              height={2024}
              alt="Random Image"
            />
            <div className="bg-black h-full">
              <div className="md:px-8 space-y-2 bg-black">
                <div className="absolute bottom-0 left-0  w-full text-left">
                  <div className="-mt-8 bg-primary pt-3 px-1">
                    <h1 className="md:text-xl text-gray-200 text-center text-xl font-bold hover:text-gray-400 py-1">
                      {postData?.title?.slice(0, 80)}...
                    </h1>
                    <p className="text-lg text-center text-orange-300 pb-2">
                      <Link
                        href={`/post/view/${postData._id}`}
                        className="font-extrabold"
                      >
                        বিস্তারিত পড়ুন
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Post;
