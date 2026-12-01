"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import SmartImage from "../ui/SmartImage";
import Icon from "../Icon/Icon";

const DELAY = 5000;

/**
 * Home page banner slider. Banners arrive from the server (no loading
 * spinner); the first slide is preloaded with priority. Each image is shown
 * whole (object-contain) over a blurred copy of itself, so banners of any
 * size fill the frame without being cut off.
 */
const HeaderSlider = ({ banners = [] }) => {
  const slides = banners.filter((b) => b?.url);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(() => new Set([0, 1]));
  const touchX = useRef(null);
  const count = slides.length;

  const go = useCallback(
    (next) => {
      if (!count) return;
      const i = (next + count) % count;
      setIndex(i);
      // Start loading the slide after the one being shown.
      setSeen((s) => new Set(s).add(i).add((i + 1) % count));
    },
    [count],
  );

  useEffect(() => {
    if (count < 2 || paused) return undefined;
    const t = setTimeout(() => go(index + 1), DELAY);
    return () => clearTimeout(t);
  }, [index, paused, count, go]);

  if (!count) {
    return (
      <section className="hero-frame grid place-items-center text-center text-white">
        <div className="px-6">
          <p className="text-3xl font-bold md:text-5xl">রূপসী বাংলা ক্লাব</p>
          <p className="mt-3 text-white/80">একটি সামাজিক উন্নয়নমূলক সংগঠন</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="hero-frame group"
      aria-roledescription="carousel"
      aria-label="ব্যানার"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {slides.map((b, i) => {
        if (!seen.has(i)) return null;
        const active = i === index;
        return (
          <div
            key={b._id || b.url}
            className={`absolute inset-0 transition-opacity duration-700 ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            aria-hidden={!active}
          >
            <SmartImage src={b.url} alt="" fill sizes="48px" quality={30} className="scale-110 object-cover blur-2xl brightness-75" priority={i === 0} fallbackLabel="" />
            <SmartImage
              src={b.url}
              alt={b.title || "ব্যানার"}
              fill
              priority={i === 0}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-contain"
            />
            {b.title && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-10 pt-16 md:px-8">
                <p className="mx-auto max-w-7xl text-lg font-bold text-white drop-shadow md:text-2xl">{b.title}</p>
              </div>
            )}
          </div>
        );
      })}

      {count > 1 && (
        <>
          <button type="button" onClick={() => go(index - 1)} className="hero-arrow left-3" aria-label="আগের ব্যানার">
            <Icon name="arrowLeft" />
          </button>
          <button type="button" onClick={() => go(index + 1)} className="hero-arrow right-3" aria-label="পরের ব্যানার">
            <Icon name="arrowRight" />
          </button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
            {slides.map((b, i) => (
              <button
                key={b._id || b.url}
                type="button"
                onClick={() => go(i)}
                aria-label={`ব্যানার ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default HeaderSlider;
