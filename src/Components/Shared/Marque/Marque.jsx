"use client";
import { usePathname } from "next/navigation";
import Marquee from "react-fast-marquee";
import { useGetEventseMarquiApiQuery, useGetTitleMarquiApiQuery } from "@/redux/services/marqueApi/marqueApiSlice";

/** Breaking-news ticker fixed to the bottom of public pages. */
const Marque = () => {
  const pathname = usePathname() || "";
  const hidden = pathname.startsWith("/dashboard") || ["/login", "/signup", "/reset-password"].includes(pathname);
  const { data: titles } = useGetTitleMarquiApiQuery(undefined, { skip: hidden });
  const { data: allEvents } = useGetEventseMarquiApiQuery(undefined, { skip: hidden });
  if (hidden) return null;

  const today = new Date().toISOString().slice(0, 10);
  const headlines = (Array.isArray(titles?.payload) ? titles.payload.slice(1) : []).filter((t) => t?.title);
  const todayEvents = (Array.isArray(allEvents?.payload?.event) ? allEvents.payload.event : []).filter((e) => e?.date?.slice(0, 10) === today);
  if (!headlines.length && !todayEvents.length) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex h-10 items-stretch border-t border-[rgb(var(--line))] bg-[rgb(var(--surface)/0.95)] text-sm shadow-[0_-4px_16px_rgb(0_0_0/0.06)] backdrop-blur">
      <span className="flex shrink-0 items-center gap-2 bg-[rgb(var(--danger))] px-3 font-bold text-white">
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> সর্বশেষ
      </span>
      <Marquee pauseOnHover speed={45} className="flex-1">
        {todayEvents.map((e) => (
          <span key={e._id} className="mx-6 font-semibold text-[rgb(var(--danger))]">
            ● আজ {e.title}
          </span>
        ))}
        {headlines.map((t) => (
          <span key={t._id} className="mx-6">
            <span className="mr-2 text-[rgb(var(--accent))]">◆</span>
            {t.title}
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default Marque;
