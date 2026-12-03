"use client";

import { useEffect, useState } from "react";
import { Banner, BannerSlide } from "./banner-slide";

const AUTOPLAY_MS = 5000;

const ARROW_PATH = {
  prev: "M15 18l-6-6 6-6",
  next: "M9 18l6-6-6-6",
} as const;

interface ArrowButtonProps {
  direction: keyof typeof ARROW_PATH;
  onClick: () => void;
  className: string;
}

function ArrowButton({ direction, onClick, className }: ArrowButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className={`absolute top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-sm transition-colors hover:bg-black/50 ${className}`}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d={ARROW_PATH[direction]} />
      </svg>
    </button>
  );
}

interface BannerCarouselProps {
  banners: Banner[];
}

export function BannerCarousel({ banners }: BannerCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = banners.length;
  const index = count ? current % count : 0;
  const go = (target: number) => setCurrent((target + count) % count);

  // One timeout per slide: any navigation restarts the countdown.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (count < 2 || paused || reduceMotion) return;

    const timer = setTimeout(() => setCurrent((index + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [count, index, paused]);

  if (count === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      className="mx-auto max-w-350 select-none py-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative">
        <div role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`}>
          <BannerSlide banner={banners[index]} />
        </div>
        {count > 1 && (
          <>
            <ArrowButton direction="prev" onClick={() => go(index - 1)} className="left-3" />
            <ArrowButton direction="next" onClick={() => go(index + 1)} className="right-8" />
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2">
          {banners.map((banner, i) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className={`cursor-pointer rounded-full border-none transition-all duration-300 ${
                i === index ? "h-1.5 w-6 bg-gray-900" : "h-1.5 w-1.5 bg-gray-300 hover:bg-gray-500"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}