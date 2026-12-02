import { SEO_EN, SITE, siteUrl } from "@/config/site";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import Footer from "@/Components/Shared/Footer/Footer";
import SafeHtml from "@/Components/SafeHtml/SafeHtml";
import SmartImage from "@/Components/ui/SmartImage";
import Icon from "@/Components/Icon/Icon";
import { LatestList, NewsCard, SectionTitle } from "@/Components/site/News";
import { bnDate, getNews, getNewsById, toPlainText } from "@/lib/siteData";

export const revalidate = 3600; // safety net; content changes revalidate on demand

// Build every post as a static page; posts added later are built on first visit.
export const dynamicParams = true;
export async function generateStaticParams() {
  const news = await getNews();
  return news.map((n) => ({ id: String(n._id) }));
}

const isoDate = (v) => {
  const d = v ? new Date(v) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toISOString() : undefined;
};
const postImage = (post) => post.metaImage || post.image || SITE.ogImage;

export async function generateMetadata({ params }) {
  const post = await getNewsById(params.id);
  if (!post) return { title: "সংবাদটি পাওয়া যায়নি", robots: { index: false, follow: true } };
  const description = toPlainText(post.details, 160) || SITE.description;
  const url = siteUrl(`/post/view/${params.id}`);
  const image = postImage(post);
  const author = post.createdBy || SITE.name;
  const published = isoDate(post.date || post.createdAt);
  const modified = isoDate(post.updatedAt) || published;
  return {
    title: post.title,
    description,
    keywords: [...new Set([...String(post.title).split(/\s+/).filter((w) => w.length > 2).slice(0, 8), ...SITE.keywords, ...SEO_EN.keywords.slice(0, 6)])],
    authors: [{ name: author }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description,
      siteName: SITE.name,
      locale: SITE.locale,
      publishedTime: published,
      modifiedTime: modified,
      authors: [author],
      section: "সংবাদ",
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description, images: [image] },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

/** Structured data so search engines understand the article (NewsArticle + breadcrumbs). */
const ArticleJsonLd = ({ post, id }) => {
  const url = siteUrl(`/post/view/${id}`);
  const published = isoDate(post.date || post.createdAt);
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
      headline: String(post.title).slice(0, 110),
      description: toPlainText(post.details, 300),
      image: [postImage(post)],
      datePublished: published,
      dateModified: isoDate(post.updatedAt) || published,
      inLanguage: "bn",
      author: { "@type": "Person", name: post.createdBy || SITE.name },
      publisher: { "@type": "Organization", name: SITE.name, url: SITE.url, logo: { "@type": "ImageObject", url: siteUrl("/Logo.jpg") } },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "হোম", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "সংবাদ", item: siteUrl("/posts/all") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  // "<" is escaped so text from a post can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
};

const page = async ({ params }) => {
  const [post, news] = await Promise.all([getNewsById(params.id), getNews()]);
  if (!post) notFound();

  const others = news.filter((p) => p._id !== params.id);
  const author = post.createdBy || "রূপসী বাংলা ক্লাব";

  return (
    <>
      <ArticleJsonLd post={post} id={params.id} />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">

        <div className="grid gap-8 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <h1 className="page-title">{post.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-[rgb(var(--line))] pb-4 text-sm text-muted">
              <span className="flex items-center gap-1.5">
                <Icon name="user" size={14} /> {author}
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="clock" size={14} /> {bnDate(post.date || post.createdAt)}
              </span>
            </div>

            {post.image && (
              <figure className="mt-6">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[rgb(var(--ink)/0.05)]">
                  <SmartImage src={post.image} alt="" fill sizes="48px" quality={30} className="scale-110 object-cover opacity-60 blur-2xl" fallbackLabel="" />
                  <SmartImage src={post.image} alt={post.title || ""} fill priority sizes="(max-width: 1024px) 100vw, 66vw" className="object-contain" />
                </div>
                <figcaption className="mt-2 text-center text-xs text-muted">ছবি: {author}</figcaption>
              </figure>
            )}

            <SafeHtml html={post.details} className="rich-content mt-6 text-[1.08rem] md:text-lg" />
          </article>

          <aside className="lg:col-span-4">
            <div className="widget lg:sticky lg:top-20">
              <SectionTitle more="/posts/all">সর্বশেষ</SectionTitle>
              <LatestList posts={others.slice(0, 8)} />
            </div>
          </aside>
        </div>

        {others.length > 0 && (
          <section className="mt-14">
            <SectionTitle more="/posts/all">আরও পড়ুন</SectionTitle>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {others.slice(0, 8).map((p) => (
                <NewsCard key={p._id} post={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
};

export default page;
