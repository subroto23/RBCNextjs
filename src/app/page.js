import { SITE, siteUrl } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import HeaderSlider from "@/Components/HeaderSlider/HeaderSlider";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import Footer from "@/Components/Shared/Footer/Footer";
import MessigingPushNotification from "@/Components/utils/messiging";
import Icon from "@/Components/Icon/Icon";
import { CompactStory, EventsWidget, LatestList, LeadStory, NewsCard, SectionTitle } from "@/Components/site/News";
import { getBanners, getNews, getUpcomingEvents } from "@/lib/siteData";

export const metadata = { alternates: { canonical: "/" } };

/** Organization + WebSite structured data for search engines. */
const SiteJsonLd = () => {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE.name,
      alternateName: "Rupashi Bangla Club",
      url: SITE.url,
      logo: siteUrl("/Logo.jpg"),
      foundingDate: "2015",
      email: "rupashi.bangla.club@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "কাদিরদী, বোয়ালমারী", addressRegion: "ফরিদপুর", addressCountry: "BD" },
    },
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "bn" },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
};

export const revalidate = 3600; // safety net; content changes revalidate on demand

const FEATURES = [
  { icon: "book", title: "শিক্ষা সহায়তা", text: "অসচ্ছল মেধাবী শিক্ষার্থীদের শিক্ষা উপকরণ ও সহায়তা প্রদান।" },
  { icon: "smokeFree", title: "মাদকমুক্ত সমাজ", text: "শিশু-কিশোর ও তরুণদের মাদকের ভয়াবহতা সম্পর্কে সচেতন করা।" },
  { icon: "heart", title: "ফ্রী চিকিৎসা ও রক্তদান", text: "ফ্রী মেডিকেল ক্যাম্প ও বিনামূল্যে রক্তদান কর্মসূচি।" },
];

const Home = async () => {
  const [news, banners, events] = await Promise.all([getNews(), getBanners(), getUpcomingEvents()]);
  const [lead, ...rest] = news;
  const secondary = rest.slice(0, 4);
  const grid = rest.slice(4, 13);
  const more = rest.slice(13, 19);

  return (
    <>
      <SiteJsonLd />
      <MessigingPushNotification />
      <Navbar />

      <HeaderSlider banners={banners} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 md:pt-10">
        {!lead ? (
          <div className="widget py-16 text-center text-muted">এই মুহূর্তে কোনো সংবাদ পাওয়া যায়নি। কিছুক্ষণ পর আবার দেখুন।</div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Main column */}
            <div className="space-y-10 lg:col-span-8">
              <section>
                <LeadStory post={lead} />
                {secondary.length > 0 && (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {secondary.map((p) => (
                      <CompactStory key={p._id} post={p} />
                    ))}
                  </div>
                )}
              </section>

              {grid.length > 0 && (
                <section>
                  <SectionTitle more="/posts/all">আরও সংবাদ</SectionTitle>
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {grid.map((p) => (
                      <NewsCard key={p._id} post={p} />
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="widget">
                <SectionTitle>সর্বশেষ</SectionTitle>
                <LatestList posts={news.slice(0, 7)} />
              </div>
              <div className="widget">
                <SectionTitle more="/upcomming">আসন্ন উৎসব</SectionTitle>
                <EventsWidget events={events.slice(0, 4)} />
              </div>
            </aside>
          </div>
        )}

        {more.length > 0 && (
          <section className="mt-12">
            <SectionTitle more="/posts/all">বিশেষ প্রতিবেদন</SectionTitle>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <NewsCard key={p._id} post={p} />
              ))}
            </div>
          </section>
        )}

        {/* About the club */}
        <section className="mt-16 grid items-center gap-8 overflow-hidden rounded-3xl border border-[rgb(var(--line))] bg-[rgb(var(--surface))] p-6 md:grid-cols-5 md:p-10">
          <div className="flex justify-center md:col-span-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[rgb(var(--brand)/0.25)] to-[rgb(var(--accent)/0.25)] blur-2xl" aria-hidden />
              <Image
                src="/Logo.jpg"
                alt="রূপসী বাংলা ক্লাবের লোগো"
                width={491}
                height={491}
                sizes="(max-width: 768px) 70vw, 320px"
                className="relative h-auto w-56 rounded-3xl bg-white object-contain shadow-2xl ring-1 ring-black/5 md:w-72"
              />
            </div>
          </div>
          <div className="md:col-span-3">
            <span className="chip chip-brand">প্রতিষ্ঠা ২০১৫</span>
            <h2 className="section-heading mt-3">রূপসী বাংলা ক্লাব</h2>
            <p className="mt-4 leading-relaxed text-muted">
              একটি সামাজিক উন্নয়নমূলক সংগঠন। ফরিদপুর জেলার বোয়ালমারী থানার কাদিরদী গ্রামে অবস্থিত। ২০১৫ সালে সমাজের অসচ্ছল, হতদরিদ্র, চিকিৎসা বঞ্চিত এবং
              দরিদ্র মেধাবী শিক্ষার্থীদের শিক্ষা উপকরণ ও শিক্ষাদানের লক্ষ্য নিয়ে যাত্রা শুরু করে।
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-3">
              {[
                ["২০১৫", "প্রতিষ্ঠাকাল"],
                ["৩টি", "মূল কার্যক্রম"],
                ["কাদিরদী", "বোয়ালমারী, ফরিদপুর"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-[rgb(var(--brand)/0.06)] p-3 text-center">
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-xl font-bold text-[rgb(var(--brand))] md:text-2xl">{v}</dd>
                  <p className="text-xs text-muted">{l}</p>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/signup" className="rounded-xl bg-[rgb(var(--brand))] px-5 py-2.5 font-semibold text-white transition hover:opacity-90">
                সদস্য হোন
              </Link>
              <Link href="/upcomming" className="rounded-xl border border-[rgb(var(--line))] px-5 py-2.5 font-semibold transition hover:bg-[rgb(var(--ink)/0.05)]">
                উৎসবের তালিকা
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-5 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="widget">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[rgb(var(--brand)/0.1)] text-[rgb(var(--brand))]">
                <Icon name={f.icon} size={22} />
              </span>
              <h3 className="card-title mt-4">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;
