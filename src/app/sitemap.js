import { siteUrl } from "@/config/site";
import { getNews } from "@/lib/siteData";

export const revalidate = 3600;

export default async function sitemap() {
  const pages = ["/", "/posts/all", "/upcomming", "/pujacada", "/earn-view", "/spend-view", "/pujacalculation"].map((path) => ({
    url: siteUrl(path),
    changeFrequency: "daily",
    priority: path === "/" ? 1 : 0.7,
  }));
  const news = (await getNews()).map((n) => ({
    url: siteUrl(`/post/view/${n._id}`),
    lastModified: n.date || n.createdAt || undefined,
    changeFrequency: "weekly",
    priority: 0.6,
  }));
  return [...pages, ...news];
}
