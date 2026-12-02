"use client";
import { useEffect, useState } from "react";
import Icon from "@/Components/Icon/Icon";
import AppBadge from "@/Components/ui/AppBadge";
import { bangladeshDate, bnNum, formatBangla, indiaDate, seasonOf, todayIn, weekdayOf } from "@/lib/bnCalendar";

const EN_MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];

const readDates = () => {
  const bdToday = todayIn("Asia/Dhaka");
  const inToday = todayIn("Asia/Kolkata");
  const bd = bangladeshDate(bdToday);
  return {
    weekday: weekdayOf(bdToday),
    english: `${bnNum(bdToday.d)} ${EN_MONTHS[bdToday.m - 1]} ${bnNum(bdToday.y)}`,
    bangladesh: formatBangla(bd),
    season: `${seasonOf(bd.month)}কাল`,
    india: formatBangla(indiaDate(inToday)),
  };
};

const Sep = () => <span className="h-3.5 w-px shrink-0 bg-[rgb(var(--line))]" aria-hidden />;

const Gregorian = ({ dates }) => (
  <span className="flex shrink-0 items-center gap-1.5 font-semibold text-[rgb(var(--ink))]">
    <Icon name="calendar" size={14} className="text-[rgb(var(--brand))]" />
    {dates.weekday}, {dates.english}
  </span>
);
const Bangladesh = ({ dates }) => (
  <span className="shrink-0" title="বাংলাদেশে প্রচলিত বাংলা তারিখ (সংশোধিত বঙ্গাব্দ)">
    <span className="mr-1 rounded bg-[rgb(var(--success)/0.12)] px-1.5 py-0.5 text-[11px] font-semibold text-[rgb(var(--success-ink))]">বাংলাদেশ</span>
    {dates.bangladesh} · {dates.season}
  </span>
);
const India = ({ dates }) => (
  <span className="shrink-0" title="ভারতে (পশ্চিমবঙ্গ) প্রচলিত বাংলা তারিখ">
    <span className="mr-1 rounded bg-[rgb(var(--accent)/0.14)] px-1.5 py-0.5 text-[11px] font-semibold text-[rgb(var(--accent-ink))]">ভারত</span>
    {dates.india}
  </span>
);

/**
 * Strip above the header: today's date in English, and the Bangla date as
 * used in Bangladesh (revised calendar) and in India (West Bengal).
 * Computed in the browser after mount, so server and client HTML match.
 */
const TodayStrip = () => {
  const [dates, setDates] = useState(null);
  const [slide, setSlide] = useState(0);
  // Phones show one date at a time, rotating every few seconds.
  useEffect(() => {
    const t = setInterval(() => setSlide((i) => (i + 1) % 3), 4000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    setDates(readDates());
    // Refresh shortly after midnight if the page stays open.
    const t = setInterval(() => setDates(readDates()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="border-b border-[rgb(var(--line))] bg-[rgb(var(--surface))] text-[13px]">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {dates ? (
          <>
            {/* Tablet and up: all three dates in one row */}
            <div className="hidden min-w-0 flex-1 items-center gap-3 whitespace-nowrap text-muted sm:flex">
              <Gregorian dates={dates} />
              <Sep />
              <Bangladesh dates={dates} />
              <Sep />
              <India dates={dates} />
            </div>
            {/* Phone: one date at a time */}
            <div className="relative h-6 min-w-0 flex-1 overflow-hidden text-muted sm:hidden" aria-live="off">
              {[<Gregorian key="g" dates={dates} />, <Bangladesh key="b" dates={dates} />, <India key="i" dates={dates} />].map((el, i) => (
                <div key={i} className={`absolute inset-0 flex items-center whitespace-nowrap transition-all duration-500 ${slide === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>
                  {el}
                </div>
              ))}
            </div>
          </>
        ) : (
          <span className="inline-block h-3 w-72 max-w-full flex-1 animate-pulse rounded bg-[rgb(var(--ink)/0.08)]" />
        )}
        <AppBadge size="sm" className="shrink-0" compactOnMobile />
      </div>
    </div>
  );
};

export default TodayStrip;
