import DataFetching from "../lib/TimeBasedDataFetching";
import Post from "./Post";

export const Posts = async () => {
  const resData = await DataFetching(
    "https://rbc-server.vercel.app/api/news/view"
  );
  const postsDatas = resData?.payload?.allNews;
  return (
    <div className="max-w-6xl mx-auto md:my-16">
      <h1
        data-aos="zoom-in"
        className="text-xl mb-8 text-primary font-extrabold md:block hidden"
      >
      </h1>
      <div className="grid md:grid-cols-3 gap-4 grid-cols-1">
        {postsDatas?.map((post) => {
          return <Post key={post._id} postData={post} />;
        })}
      </div>
    </div>
  );
};
