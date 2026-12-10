"use client";

import Image from "next/image";
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const INTRO_KEY = "narynth-intro";

/**
 * The official tagline, word by word, in solid silver tones. The tone steps up
 * across the line so the metal reads as one surface without a single gradient.
 */
const WORDS = [
  { text: "Exists", tone: "#777777" },
  { text: "Beyond", tone: "#a6a6a6" },
  { text: "Expectations.", tone: "#c6c6c6" },
] as const;

/** Monogram box inside the lockup, as a share of the lockup image. */
const MARK_BOX = { left: "0%", top: "0%", width: "28.699%", height: "98.101%" };

/* ── Timing, in timeline seconds ─────────────────────────────────────── */
const SEPARATE_AT = 6.9; // wordmark lets go of the monogram
const TRAVEL_AT = 7.75; // the monogram leaves for the navigation bar
const TRAVEL_DUR = 2.25;
const LAND_AT = TRAVEL_AT + TRAVEL_DUR;

type Phase = "boot" | "playing" | "done";

/**
 * Cinematic opening: the tagline, then the official Narynth Labs lockup, then
 * the wordmark lets go and the NL monogram itself flies across the screen into
 * the navigation bar, while the hero layers in behind it. The monogram is one
 * element from the first frame to the last — it settles onto the real navbar
 * logo's measured position and size, so the brand becomes the navigation.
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

    /* Every element the sequence writes inline styles to. Handing them back to
       the stylesheet at the end is what leaves the page exactly as it was. */
    const touched: HTMLElement[] = [];
    const reset = () => {
      for (const el of touched) {
        for (const property of [
          "opacity",
          "transform",
          "translate",
          "scale",
          "rotate",
          "visibility",
          "filter",
          "will-change",
        ]) {
          el.style.removeProperty(property);
        }
      }
      touched.length = 0;
    };

    const finish = () => {
      window.clearTimeout(fallback);
      if (doneRef.current) return;
      doneRef.current = true;
      shell.dataset.intro = "done";
      html.classList.remove("intro-running");
      body.style.overflow = "";
      reset();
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

    // The destination is measured against the viewport, so start from the top.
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

      const lockup = logo.querySelector<HTMLImageElement>(".intro-logo-lockup");

      /* ── The two boxes the monogram has to bridge ──────────────────────
         Its own resting box, measured before any transform, and the box of
         the logo the navigation bar actually renders. Nothing here is a
         hardcoded coordinate, so every viewport lands where it should. */
      const markRect = mark.getBoundingClientRect();
      const origin = {
        x: markRect.left + markRect.width / 2,
        y: markRect.top + markRect.height / 2,
      };

      const navImg = shell.querySelector<HTMLImageElement>(".nav-brand img");
      const navRect = navImg ? navImg.getBoundingClientRect() : null;
      const canLand = Boolean(navImg && navRect && navRect.width > 1 && navRect.height > 1);
      const target = {
        x: navRect ? navRect.left + navRect.width / 2 : origin.x,
        y: navRect ? navRect.top + navRect.height / 2 : origin.y,
      };
      const landingScale = navRect ? navRect.width / markRect.width : 1;

      /* The bar's logo is a silhouette: white on the dark hero, black on the
         light one. The monogram has to arrive in that colour, not switch to
         it on the last frame. */
      const navFilter = navImg ? window.getComputedStyle(navImg).filter : "none";
      const settlesDark =
        navFilter.includes("brightness(0)") && !navFilter.includes("invert(1)");

      /* A shallow bow, so the monogram lifts and then sweeps into the corner
         instead of sliding down a straight diagonal. */
      const spanX = target.x - origin.x;
      const spanY = target.y - origin.y;
      const span = Math.hypot(spanX, spanY) || 1;
      const bow = span * 0.19;
      const control = {
        x: origin.x + spanX / 2 + (-spanY / span) * bow,
        y: origin.y + spanY / 2 + (spanX / span) * bow,
      };

      /* ── The page behind the monogram ───────────────────────────────── */
      const title = shell.querySelector<HTMLElement>(".hero-title");
      const lead = shell.querySelector<HTMLElement>(".hero-lead");
      const actions = shell.querySelector<HTMLElement>(".hero-actions");
      const navItems = Array.from(
        shell.querySelectorAll<HTMLElement>(
          ".nav-brand, .nav-link, .nav-cta, .nav-icon-btn",
        ),
      );

      const heroBlocks = [title, lead, actions].filter(
        (el): el is HTMLElement => Boolean(el),
      );
      touched.push(...heroBlocks, ...navItems, mark);
      if (navImg) touched.push(navImg);

      if (heroBlocks.length) gsap.set(heroBlocks, { opacity: 0, y: 18 });
      if (navItems.length) gsap.set(navItems, { opacity: 0, y: 8 });
      // The bar's own logo waits for the monogram to arrive.
      if (navImg) gsap.set(navImg, { autoAlpha: 0 });
      if (settlesDark) gsap.set(mark, { filter: "invert(0)" });

      gsap.set(words, { xPercent: -102 });
      gsap.set(logo, { scale: 0.975 });

      /* ── One continuous timeline, no cuts ─────────────────────────────── */
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
      timeline = tl;

      /* Scene 1 — three words, one after another */
      [0.55, 1.12, 1.69].forEach((at, index) => {
        tl.fromTo(
          words[index],
          { xPercent: -102, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 1.25, ease: "expo.out" },
          at,
        );
      });

      /* Scene 2 — the complete line holds at centre, then dissolves */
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

      /* Scene 3 — the official lockup settles */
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

      /* Scene 4 — the wordmark separates. The monogram is already drawn on
         top of the same spot in the lockup, so switching to it is invisible:
         only the wordmark leaves, and one element is left standing. */
      if (lockup) {
        tl.set(mark, { opacity: 1 }, SEPARATE_AT).to(
          lockup,
          { opacity: 0, duration: 0.95, ease: "power2.inOut" },
          SEPARATE_AT,
        );
      } else {
        tl.set(mark, { opacity: 1 }, SEPARATE_AT);
      }

      /* Scene 5 — the hero comes back behind the monogram. The backdrop lets
         go first and the place itself arrives, then the page builds up from the
         middle out. The copy waits until the monogram has cleared the centre,
         so nothing is read through it. */
      tl.to(backdrop, { opacity: 0, duration: 1.5, ease: "power2.inOut" }, TRAVEL_AT + 0.05);
      if (title)
        tl.to(title, { opacity: 1, y: 0, duration: 1.05, ease: "power2.out" }, TRAVEL_AT + 1.12);
      if (lead)
        tl.to(lead, { opacity: 1, y: 0, duration: 0.85, ease: "power2.out" }, TRAVEL_AT + 1.3);
      if (actions)
        tl.to(actions, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, TRAVEL_AT + 1.45);
      if (navItems.length)
        tl.to(
          navItems,
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power2.out" },
          TRAVEL_AT + 1.5,
        );

      /* Scene 6 — the journey. One eased parameter drives the quadratic curve
         and the scale together, so the monogram cannot arrive at a size or a
         place the tween did not intend. */
      if (canLand) {
        const journey = { p: 0 };
        tl.to(
          journey,
          {
            p: 1,
            duration: TRAVEL_DUR,
            ease: "power3.inOut",
            onUpdate: () => {
              const p = journey.p;
              const u = 1 - p;
              const x = u * u * origin.x + 2 * u * p * control.x + p * p * target.x;
              const y = u * u * origin.y + 2 * u * p * control.y + p * p * target.y;
              const s = 1 + (landingScale - 1) * p;
              mark.style.transform = `translate3d(${(x - origin.x).toFixed(2)}px, ${(
                y - origin.y
              ).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
            },
          },
          TRAVEL_AT,
        );

        if (settlesDark) {
          /* The bar's logo is black on the light hero. The monogram turns over
             late, while it is small and over the dark upper band, so the change
             never reads as a grey badge crossing the headline. */
          tl.to(mark, { filter: "invert(1)", duration: 0.45, ease: "power2.inOut" }, TRAVEL_AT + 1.35);
        }

        /* The hand-off: the monogram is already the bar's logo at the exact
           measured box, so the real element takes over in one frame. */
        tl.call(
          () => {
            if (!navImg) return;
            navImg.style.removeProperty("opacity");
            navImg.style.removeProperty("visibility");
            mark.style.opacity = window.getComputedStyle(navImg).opacity;
          },
          undefined,
          LAND_AT,
        ).set(mark, { opacity: 0 }, LAND_AT + 0.002);
      } else {
        tl.to(mark, { opacity: 0, duration: 0.7, ease: "power2.inOut" }, TRAVEL_AT + 0.6);
      }

      tl.call(() => html.classList.remove("intro-running"), undefined, LAND_AT + 0.35).call(
        finish,
        undefined,
        LAND_AT + 0.45,
      );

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
      reset();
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
