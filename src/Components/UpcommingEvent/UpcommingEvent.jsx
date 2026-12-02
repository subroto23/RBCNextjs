import Link from "next/link";
import Navbar from "../Shared/Navbar/Navbar";
import Footer from "../Shared/Footer/Footer";
import Icon from "../Icon/Icon";
import { bnNum, dayParts, daysUntil, getUpcomingEvents } from "@/lib/siteData";

const whenLabel = (days) => (days <= 0 ? "আজ" : days === 1 ? "আগামীকাল" : `${bnNum(days)} দিন পর`);

const DateTile = ({ date, big = false }) => {
  const d = dayParts(date);
  return (
    <span className={`grid shrink-0 place-items-center rounded-2xl text-center leading-tight ${big ? "h-24 w-24 bg-white/15 text-white ring-1 ring-white/25" : "h-16 w-16 bg-[rgb(var(--brand)/0.1)] text-[rgb(var(--brand))]"}`}>
      <span>
        <span className={`block font-bold ${big ? "text-4xl" : "text-2xl"}`}>{d.day}</span>
        <span className={`block ${big ? "text-sm" : "text-xs"}`}>{d.month}</span>
      </span>
    </span>
  );
};

/** Upcoming festivals: the next one featured, the rest grouped by month. */
const UpcommingEvent = async () => {
  const events = await getUpcomingEvents();
  const [next, ...rest] = events;

  const groups = [];
  rest.forEach((e) => {
    const key = String(e.date).slice(0, 7);
    let g = groups.find((x) => x.key === key);
    if (!g) groups.push((g = { key, label: `${dayParts(e.date).monthLong} ${dayParts(e.date).year}`, items: [] }));
    g.items.push(e);
  });

  return (
    <>
      <Navbar />
      <section className="site-footer text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 md:py-14">
          <h1 className="page-title">উৎসবের তালিকা</h1>
          <p className="mt-2 text-white/75">এই বছরের আসন্ন সকল উৎসব ও অনুষ্ঠান এক নজরে — মোট {bnNum(events.length)}টি</p>

          {next && (
            <div className="mt-8 flex flex-col gap-5 rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur sm:flex-row sm:items-center md:p-6">
              <DateTile date={next.date} big />
              <div className="min-w-0 flex-1">
                <span className="rounded-full bg-[#f2b134] px-3 py-1 text-xs font-bold text-[#3a2304]">পরবর্তী উৎসব</span>
                <p className="mt-3 text-2xl font-bold md:text-3xl">{next.title}</p>
                {next.subtitle && <p className="mt-1 text-white/75">{next.subtitle}</p>}
              </div>
              <div className="rounded-2xl bg-[#ffffff] px-6 py-4 text-center text-[#2a2185]">
                {daysUntil(next.date) <= 0 ? (
                  <p className="text-2xl font-bold">আজ</p>
                ) : (
                  <>
                    <p className="text-4xl font-bold leading-none">{bnNum(daysUntil(next.date))}</p>
                    <p className="mt-1 text-sm font-semibold">দিন বাকি</p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        {!events.length ? (
          <div className="widget py-16 text-center">
            <p className="text-4xl">🪔</p>
            <p className="mt-3 font-semibold">আসন্ন কোনো উৎসব পাওয়া যায়নি</p>
            <p className="mt-1 text-sm text-muted">নতুন উৎসব যুক্ত হলে এখানে দেখা যাবে।</p>
          </div>
        ) : !groups.length ? null : (
          <div className="space-y-10">
            {groups.map((g) => (
              <section key={g.key}>
                <h2 className="section-heading mb-4 flex items-center gap-3">
                  <Icon name="calendar" size={18} className="text-[rgb(var(--brand))]" />
                  {g.label}
                  <span className="h-px flex-1 bg-[rgb(var(--line))]" />
                  <span className="chip chip-muted">{bnNum(g.items.length)}টি</span>
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((e, i) => {
                    const days = daysUntil(e.date);
                    return (
                      <li key={e._id || `${e.date}-${i}`} className="news-card flex items-center gap-4 p-4">
                        <DateTile date={e.date} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold">{e.title}</p>
                          {e.subtitle && <p className="mt-0.5 truncate text-sm text-muted">{e.subtitle}</p>}
                          <span className={`chip mt-2 ${days <= 7 ? "chip-accent" : "chip-muted"}`}>{whenLabel(days)}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default UpcommingEvent;
