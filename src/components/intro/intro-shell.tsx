"use client";

import Image from "next/image";
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const INTRO_KEY = "narynth-intro";

/**
 * The official tagline, word by word, in solid silver tones. The tone steps up
 * across the line so the metal reads as one surface without a single gradient.
 */
const WORDS = [
  { text: "Exists", tone: "#b6b9bb" },
  { text: "Beyond", tone: "#ced1d3" },
  { text: "Expectations.", tone: "#e6e8e9" },
] as const;

/** Monogram box inside the lockup, as a share of the lockup image. */
const MARK_BOX = { left: "0%", top: "0%", width: "28.699%", height: "98.101%" };

type Phase = "boot" | "playing" | "done";

/**
 * Cinematic opening: the tagline, then the official Narynth Labs logo, then the
 * NL monogram itself becomes the window the homepage is revealed through.
 * Strictly monochrome — pure black, silver and white. Runs once per session and
 * never for reduced-motion visitors.
 */
export function IntroShell({ children }: { children: ReactNode }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLImageElement>(null);
  const controlsRef = useRef<{ fastForward: () => void } | null>(null);
  const doneRef = useRef(false);
  const [phase, setPhase] = useState<Phase>("boot");

  const skip = useCallback(() => {
    const controls = controlsRef.current;
    if (controls) {
      controls.fastForward();
      return;
    }
    document.documentElement.classList.remove("intro-running");
    document.body.style.overflow = "";
    doneRef.current = true;
    setPhase("done");
  }, []);

  useEffect(() => {
    // Returning visitors and reduced-motion visitors are skipped before paint by
    // the inline bootstrap; the overlay is already display:none for them.
    if (document.documentElement.classList.contains("intro-skip")) return;

    const shell = shellRef.current;
    const backdrop = backdropRef.current;
    const stage = stageRef.current;
    if (!shell || !backdrop || !stage) return;

    const html = document.documentElement;
    const body = document.body;
    let cancelled = false;
    let timeline: { timeScale: (value: number) => void; kill: () => void } | null = null;
    let fallback = 0;

    const finish = () => {
      window.clearTimeout(fallback);
      if (doneRef.current) return;
      doneRef.current = true;
      shell.dataset.intro = "done";
      html.classList.remove("intro-running");
      body.style.overflow = "";
      try {
        sessionStorage.setItem(INTRO_KEY, "seen");
      } catch {
        /* storage can be unavailable in private mode */
      }
      controlsRef.current = null;
      if (!cancelled) setPhase("done");
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") timeline?.timeScale(12);
    };

    // The mask is measured against the viewport, so start from the very top.
    window.scrollTo(0, 0);
    body.style.overflow = "hidden";
    html.classList.add("intro-running");
    document.addEventListener("keydown", onKey);

    // Warm the hero art while the opening plays, so the reveal never stalls.
    for (const src of ["/images/hero-portrait.jpg", "/images/work-aerocotton.jpg"]) {
      const image = new window.Image();
      image.src = src;
      void image.decode().catch(() => undefined);
    }

    fallback = window.setTimeout(() => {
      if (!timeline) finish();
    }, 3500);

    void (async () => {
      const { gsap } = await import("gsap");
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 800)),
      ]);
      if (cancelled || doneRef.current) return;
      window.clearTimeout(fallback);

      const q = gsap.utils.selector(stage);
      const words = q(".intro-word");
      const tagline = q(".intro-tagline");
      const logo = logoRef.current;
      const mark = markRef.current;
      if (!logo || !mark) return;

      /* The monogram's on-screen box at rest — the origin of the reveal. It is
         measured before any transform is applied, so the mask matches the mark. */
      const rect = mark.getBoundingClientRect();
      const box = {
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
        w: rect.width,
        h: rect.height,
      };
      const maxScale = Math.max(
        (window.innerWidth * 1.75) / box.w,
        (window.innerHeight * 1.75) / box.h,
      );

      gsap.set(words, { xPercent: -102 });
      gsap.set(logo, { scale: 0.975 });

      function applyMask(width: number, height: number, cx: number, cy: number) {
        html.style.setProperty("--nl-w", `${width}px`);
        html.style.setProperty("--nl-h", `${height}px`);
        html.style.setProperty("--nl-x", `${cx - width / 2}px`);
        html.style.setProperty("--nl-y", `${cy - height / 2}px`);
      }

      function applyFlood(size: number) {
        html.style.setProperty("--nl-flood", `${size}px`);
        html.style.setProperty("--nl-fx", `${(window.innerWidth - size) / 2}px`);
        html.style.setProperty("--nl-fy", `${(window.innerHeight - size) / 2}px`);
      }

      applyMask(box.w, box.h, box.cx, box.cy);
      applyFlood(0);

      /* One continuous timeline. Every scene starts where the previous one has
         come to rest, and every fade overlaps its neighbours, so nothing cuts. */
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
      timeline = tl;

      /* ── Scene 1 — three words, one after another ───────────────────── */
      [0.55, 1.12, 1.69].forEach((at, index) => {
        tl.fromTo(
          words[index],
          { xPercent: -102, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 1.25, ease: "expo.out" },
          at,
        );
      });

      /* ── Scene 2 — the complete line holds at centre, then dissolves ── */
      tl.to(
        words,
        {
          scale: 0.985,
          opacity: 0,
          filter: "blur(5px)",
          duration: 0.95,
          stagger: 0.06,
          ease: "power2.inOut",
        },
        3.9,
      ).to(tagline, { opacity: 0, duration: 0.85, ease: "power1.inOut" }, 4.02);

      /* ── Scene 3 — the official lockup settles ─────────────────────── */
      tl.fromTo(
        logo,
        { opacity: 0, scale: 0.975, filter: "blur(9px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "power2.out",
        },
        4.9,
      );

      /* ── Scene 4 — the monogram becomes the gateway ─────────────────── */
      const takeoverAt = 6.95;
      const expandAt = 7.45;
      const zoom = { value: 1 };
      const flood = { value: 0 };
      const endFlood = Math.hypot(window.innerWidth, window.innerHeight) * 2;

      tl.call(
        () => {
          shell.dataset.intro = "mask";
        },
        undefined,
        takeoverAt,
      )
        .to(logo, { opacity: 0, duration: 0.4, ease: "power2.inOut" }, takeoverAt)
        .to(backdrop, { opacity: 0, duration: 0.95, ease: "power2.inOut" }, takeoverAt + 0.4)
        .to(
          zoom,
          {
            value: maxScale,
            duration: 2.45,
            ease: "power3.in",
            onUpdate: () => {
              const progress = (zoom.value - 1) / (maxScale - 1);
              const cx = box.cx + (window.innerWidth / 2 - box.cx) * progress;
              const cy = box.cy + (window.innerHeight / 2 - box.cy) * progress;
              applyMask(box.w * zoom.value, box.h * zoom.value, cx, cy);
              mark.style.transform = `translate3d(${cx - box.cx}px, ${cy - box.cy}px, 0) scale(${zoom.value})`;
            },
          },
          expandAt,
        )
        .to(
          flood,
          {
            value: endFlood,
            duration: 1.2,
            ease: "power1.inOut",
            onUpdate: () => applyFlood(flood.value),
          },
          expandAt + 1.55,
        )
        .call(() => html.classList.remove("intro-running"), undefined, expandAt + 2.55)
        .call(finish, undefined, expandAt + 2.8);

      controlsRef.current = { fastForward: () => tl.timeScale(12) };
      tl.timeScale(1.2).play();
      if (process.env.NODE_ENV !== "production") {
        (window as unknown as { __narynthIntro?: unknown }).__narynthIntro = tl;
      }
      if (!cancelled) setPhase("playing");
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      document.removeEventListener("keydown", onKey);
      timeline?.kill();
      body.style.overflow = "";
      html.classList.remove("intro-running");
      if (!doneRef.current) shell.dataset.intro = "done";
    };
  }, []);

  return (
    <>
      <div ref={shellRef} className="intro-shell" inert={phase === "playing"}>
        {children}
      </div>

      {phase !== "done" && (
        <div ref={stageRef} className="intro" aria-hidden="true">
          <div ref={backdropRef} className="intro-backdrop" />

          <div className="intro-tagline-wrap">
            <p className="intro-tagline">
              {WORDS.map((word, index) => (
                <Fragment key={word.text}>
                  <span className="intro-word-clip">
                    <span className="intro-word" style={{ color: word.tone }}>
                      {word.text}
                    </span>
                  </span>
                  {index < WORDS.length - 1 ? " " : null}
                </Fragment>
              ))}
            </p>
          </div>

          <div className="intro-center">
            <div ref={logoRef} className="intro-logo">
              <Image
                src="/intro/nl-lockup.png"
                alt=""
                width={1122}
                height={158}
                priority
                unoptimized
                className="intro-logo-lockup"
              />
              <Image
                ref={markRef}
                src="/intro/nl-mark.png"
                alt=""
                width={322}
                height={155}
                priority
                unoptimized
                className="intro-mark"
                style={MARK_BOX}
              />
            </div>
          </div>
        </div>
      )}

      {phase !== "done" && (
        <button type="button" onClick={skip} className="intro-skip-btn">
          Skip intro
          <svg viewBox="0 0 12 12" aria-hidden="true" className="size-2.5">
            <path
              d="M2 6h7M6.6 2.6 10 6l-3.4 3.4"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </>
  );
}
