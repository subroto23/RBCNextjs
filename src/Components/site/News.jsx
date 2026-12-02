import Link from "next/link";
import FitImage from "../ui/FitImage";
import Icon from "../Icon/Icon";
import { bnDate, bnNum, dayParts, daysUntil, toPlainText } from "@/lib/siteData";

const href = (post) => `/post/view/${post._id}`;

export const SectionTitle = ({ children, more }) => (
  <div className="section-title">
    <h2>{children}</h2>
    {more && (
      <Link href={more} className="flex items-center gap-0.5 text-sm font-semibold text-[rgb(var(--brand))] hover:underline">
        সব দেখুন <Icon name="arrowRight" size={14} />
      </Link>
    )}
  </div>
);

const Meta = ({ post }) => (
  <p className="flex items-center gap-1.5 text-xs text-muted">
    <Icon name="clock" size={12} />
    {bnDate(post.date || post.createdAt)}
    {post.createdBy && <span className="truncate">· {post.createdBy}</span>}
  </p>
);

/** Big top story: image left, headline and summary right (stacked on mobile). */
export const LeadStory = ({ post }) => (
  <article className="news-card group grid overflow-hidden md:grid-cols-5">
    <Link href={href(post)} className="relative block aspect-[16/10] overflow-hidden bg-[rgb(var(--ink)/0.06)] md:col-span-3">
      <FitImage src={post.image} alt={post.title || ""} priority sizes="(max-width: 768px) 100vw, 60vw" className="transition duration-500 group-hover:scale-[1.03]" />
      <span className="absolute left-3 top-3 rounded-full bg-[rgb(var(--accent-solid))] px-3 py-1 text-xs font-bold text-white">প্রধান খবর</span>
    </Link>
    <div className="flex flex-col justify-center gap-3 p-5 md:col-span-2 md:p-6">
      <Link href={href(post)}>
        <h3 className="section-heading transition group-hover:text-[rgb(var(--brand))]">{post.title}</h3>
      </Link>
      <p className="line-clamp-4 text-[0.95rem] leading-relaxed text-muted">{toPlainText(post.details, 260)}</p>
      <Meta post={post} />
    </div>
  </article>
);

/** Standard card for grids. */
export const NewsCard = ({ post, priority = false }) => (
  <article className="news-card group flex flex-col overflow-hidden">
    <Link href={href(post)} className="relative block aspect-[16/10] overflow-hidden bg-[rgb(var(--ink)/0.06)]">
      <FitImage src={post.image} alt={post.title || ""} priority={priority} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="transition duration-500 group-hover:scale-[1.03]" />
    </Link>
    <div className="flex flex-1 flex-col gap-2 p-4">
      <Link href={href(post)}>
        <h3 className="card-title line-clamp-2 transition group-hover:text-[rgb(var(--brand))]">{post.title}</h3>
      </Link>
      <p className="line-clamp-2 text-sm text-muted">{toPlainText(post.details, 120)}</p>
      <div className="mt-auto pt-1">
        <Meta post={post} />
      </div>
    </div>
  </article>
);

/** Small horizontal item: thumbnail + headline. */
export const CompactStory = ({ post }) => (
  <article className="group flex gap-3">
    <Link href={href(post)} className="relative block aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-[rgb(var(--ink)/0.06)] sm:w-32">
      <FitImage src={post.image} sizes="128px" />
    </Link>
    <div className="min-w-0">
      <Link href={href(post)}>
        <h3 className="line-clamp-3 font-semibold leading-snug transition group-hover:text-[rgb(var(--brand))]">{post.title}</h3>
      </Link>
      <div className="mt-1">
        <Meta post={post} />
      </div>
    </div>
  </article>
);

/** Numbered "latest" list for the sidebar. */
export const LatestList = ({ posts }) => (
  <ol className="divide-y divide-[rgb(var(--line))]">
    {posts.map((post, i) => (
      <li key={post._id} className="flex gap-3 py-3 first:pt-0 last:pb-0">
        <span className="text-2xl font-bold leading-none text-[rgb(var(--brand)/0.75)]">{bnNum(i + 1)}</span>
        <Link href={href(post)} className="line-clamp-2 text-[0.93rem] font-medium leading-snug hover:text-[rgb(var(--brand))]">
          {post.title}
        </Link>
      </li>
    ))}
  </ol>
);

export const EventsWidget = ({ events }) => {
  if (!events.length) {
    return <p className="text-sm text-muted">আসন্ন কোনো উৎসব পাওয়া যায়নি।</p>;
  }
  return (
    <ul className="space-y-3">
      {events.map((e) => {
        const d = dayParts(e.date);
        const left = daysUntil(e.date);
        return (
          <li key={e._id || e.date + e.title} className="flex items-center gap-3">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[rgb(var(--brand)/0.1)] text-center leading-tight text-[rgb(var(--brand))]">
              <span>
                <span className="block text-lg font-bold">{d.day}</span>
                <span className="block text-[10px]">{d.month}</span>
              </span>
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold">{e.title}</p>
              <p className="text-xs text-muted">{left <= 0 ? <span className="chip chip-success">আজ</span> : `আর ${bnNum(left)} দিন বাকি`}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
