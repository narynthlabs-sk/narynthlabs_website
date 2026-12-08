"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { hero, brand } from "@/lib/content";

/* Re-encoded for scrubbing: a keyframe every six frames (the original had
   three in five seconds, so every scroll seek had to decode half a second
   of footage) and the moov atom moved to the front of the file. */
const VIDEO_SRC = "/assets/zsky-scrub.mp4";
const VIDEO_POSTER = "/assets/zsky-poster.jpg";

/** Scroll distance the pinned sequence occupies, in viewport heights. */
const SCROLL_LENGTH_VH = 3.4;

/* Progress map. The video finishes just before the whiteout so the final
   frames sit still under the light instead of racing it. */
const VIDEO_SPAN = 0.9;
const COPY_END = 0.2;
const SCRIM_FROM = 0.38;
const SCRIM_SPAN = 0.3;
const WHITEOUT_FROM = 0.64;
const WHITEOUT_SPAN = 0.32;
const NAV_FADE_AT = 0.62;

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="size-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 11.5 11.5 4.5M5.6 4.5h5.9v5.9" />
    </svg>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const whiteRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const scrim = scrimRef.current;
    const white = whiteRef.current;
    const copy = copyRef.current;
    if (!section || !video || !scrim || !white || !copy) return;

    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const smooth = (t: number) => t * t * (3 - 2 * t);

    let frame = 0;
    let trigger: { kill: () => void } | null = null;
    let disposed = false;
    let duration = 0;
    let ready = false;
    let target = 0;
    let playhead = 0;
    let lastSeek = -1;
    let bright = false;

    // Safari ignores the declarative attribute in some cases.
    video.muted = true;

    const setBright = (next: boolean) => {
      if (next === bright) return;
      bright = next;
      if (bright) root.setAttribute("data-hero-bright", "1");
      else root.removeAttribute("data-hero-bright");
    };

    /* Single write pass: every scroll update touches only opacity/transform,
       so the browser never re-lays-out the page while the hero is pinned. */
    const paint = (progress: number) => {
      const copyOut = smooth(clamp01(progress / COPY_END));
      copy.style.opacity = (1 - copyOut).toFixed(3);
      copy.style.transform = `translate3d(0, ${(-30 * copyOut).toFixed(2)}px, 0)`;
      copy.style.pointerEvents = copyOut > 0.95 ? "none" : "";

      const scrimOut = smooth(clamp01((progress - SCRIM_FROM) / SCRIM_SPAN));
      scrim.style.opacity = (1 - scrimOut).toFixed(3);

      const light = smooth(clamp01((progress - WHITEOUT_FROM) / WHITEOUT_SPAN));
      white.style.opacity = light.toFixed(3);

      setBright(progress > NAV_FADE_AT);
    };

    const release = () => {
      bright = false;
      root.removeAttribute("data-hero-bright");
    };

    const syncDuration = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration;
      }
    };

    const onLoaded = () => {
      syncDuration();
      if (!ready) {
        ready = true;
        video.dataset.ready = "true";
        try {
          video.currentTime = 0.001;
        } catch {
          /* seeking before the buffer is ready is harmless */
        }
        lastSeek = video.currentTime;
      }
    };

    video.addEventListener("loadedmetadata", syncDuration);
    video.addEventListener("durationchange", syncDuration);
    video.addEventListener("loadeddata", onLoaded);
    video.addEventListener("canplay", onLoaded);

    /* A stalled range request used to leave the hero on a black frame:
       retry the source once, then let the poster hold the frame. */
    let retried = false;
    const onError = () => {
      if (retried || disposed) return;
      retried = true;
      window.setTimeout(() => {
        if (!disposed) video.load();
      }, 400);
    };
    video.addEventListener("error", onError);

    /* The source can finish loading before this effect attaches — a warm
       cache or a second visit does it in well under a frame — and then no
       loadeddata fires at all, leaving the element hidden behind a black
       frame. Take the state we already have. */
    syncDuration();
    if (video.readyState >= 2) onLoaded();

    /* Frame pump. Scroll sets `target`; the playhead eases toward it and only
       commits a seek once it has moved a third of a frame, so a fast flick
       cannot queue hundreds of seeks and a slow one still updates smoothly. */
    const pump = () => {
      if (disposed) return;
      frame = window.requestAnimationFrame(pump);

      // The light only lets go once the hero has actually left the viewport —
      // the same boundary the bar uses — so the final frame stays pure white.
      if (bright && section.getBoundingClientRect().bottom <= 1) release();

      if (!ready || duration <= 0 || reducedMotion.matches) return;

      const goal = clamp01(target) * Math.max(0, duration - 0.05);
      playhead += (goal - playhead) * 0.18;
      if (Math.abs(goal - playhead) < 0.004) playhead = goal;

      if (Math.abs(playhead - lastSeek) >= 0.016 && !video.seeking) {
        lastSeek = playhead;
        try {
          video.currentTime = playhead;
        } catch {
          /* ignore out-of-range seeks during teardown */
        }
      }
    };

    paint(0);
    pump();

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      if (reducedMotion.matches) return;

      trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * SCROLL_LENGTH_VH)}`,
        pin: section,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          paint(self.progress);
          target = clamp01(self.progress / VIDEO_SPAN);
        },
      });

      ScrollTrigger.refresh();
    })();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      trigger?.kill();
      video.removeEventListener("loadedmetadata", syncDuration);
      video.removeEventListener("durationchange", syncDuration);
      video.removeEventListener("loadeddata", onLoaded);
      video.removeEventListener("canplay", onLoaded);
      video.removeEventListener("error", onError);
      release();
      copy.style.removeProperty("opacity");
      copy.style.removeProperty("transform");
      copy.style.removeProperty("pointer-events");
      scrim.style.removeProperty("opacity");
      white.style.removeProperty("opacity");
    };
  }, []);

  return (
    <section id="home" className="hero hero--cinema" ref={sectionRef}>
      <div className="hero-media">
        <video
          ref={videoRef}
          className="hero-video"
          src={VIDEO_SRC}
          poster={VIDEO_POSTER}
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>
      <div className="hero-scrim" aria-hidden="true" ref={scrimRef} />
      <div className="hero-whiteout" aria-hidden="true" ref={whiteRef} />

      <div className="hero-inner" ref={copyRef}>
        {/* The bar is fixed above this frame; the slot only reserves its height. */}
        <div className="hero-nav" aria-hidden="true" />

        <div className="hero-center">
          <p className="hero-eyebrow">
            <span>{hero.edition}</span>
            <span aria-hidden="true">·</span>
            <span>{hero.statusPill}</span>
          </p>

          <h1 className="hero-title">
            {brand.claimLines.lead}
            <em>{brand.claimLines.em}</em>
          </h1>

          <p className="hero-lead">{brand.tagline}</p>

          <div className="hero-actions">
            <Link href={hero.primaryCta.href} className="home-btn">
              {hero.primaryCta.label}
              <Arrow />
            </Link>
            <Link href={hero.secondaryCta.href} className="home-link">
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="hero-foot">
          <span>
            {hero.availability[0]} {hero.availability[1]}
          </span>
          <Link href="/work#aerocotton" className="hero-foot-link">
            <span aria-hidden="true">↳</span>
            {hero.nowChip}
          </Link>
          <span className="hero-foot-end">
            {hero.meta.left} · {hero.meta.right}
          </span>
        </div>
      </div>
    </section>
  );
}
