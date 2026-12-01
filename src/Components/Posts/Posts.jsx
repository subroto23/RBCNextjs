import { NewsCard } from "../site/News";
import { getNews } from "@/lib/siteData";

/** Grid of news cards. `exclude` hides one post (e.g. the one being read). */
export const Posts = async ({ limit, exclude } = {}) => {
  const all = await getNews();
  const list = all.filter((p) => p._id !== exclude).slice(0, limit || undefined);
  if (!list.length) {
    return <p className="widget py-10 text-center text-muted">কোনো সংবাদ পাওয়া যায়নি।</p>;
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {list.map((post) => (
        <NewsCard key={post._id} post={post} />
      ))}
    </div>
  );
};
