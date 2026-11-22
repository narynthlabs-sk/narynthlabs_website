"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Hero portrait with a restrained scroll parallax.
 * Disabled entirely under prefers-reduced-motion.
 */
export function HeroPortrait() {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId = 0;
    const update = () => {
      frameId = 0;
      const rect = frame.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const progress = Math.min(Math.max(1 - rect.top / viewport, 0), 1.4);
      image.style.setProperty("--parallax", `${(progress - 0.4) * 22}px`);
    };
    const onScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative w-full overflow-hidden rounded-[4px] bg-paper-2 aspect-[0.86] sm:aspect-[0.92] lg:aspect-[0.66]"
    >
      <div
        ref={imageRef}
        className="absolute inset-0 [transform:translate3d(0,var(--parallax,0),0)_scale(1.08)]"
      >
        <Image
          src="/images/hero-portrait.jpg"
          alt="Studio portrait of a person in dark outerwear, seen from behind — Narynth Labs"
          fill
          priority
          sizes="(max-width: 1024px) 90vw, 30vw"
          className="object-cover object-[50%_22%] grayscale-[0.35] contrast-[1.03]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5"
      />
    </div>
  );
}
