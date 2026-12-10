"use client";

import { Fragment, useEffect, useRef } from "react";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

/**
 * The statement is split once, at module scope: the words never change, so the
 * scroll handler only has to flip a data attribute on the ones crossing the
 * threshold. No React state, no re-render per frame.
 */
const WORDS = editorial.about.statement.split(" ");

/**
 * 01 · The studio.
 *
 * A print-method manifesto: the whole sentence is set in a very light grey and
 * the scroll pulls ink through it, word by word, while the page is held still.
 * The stage is `position: sticky` inside a tall track, so the pin needs no
 * layout interference and releases into the next section without a seam.
 */
export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    const text = textRef.current;
    if (!section || !track || !stage || !text) return;

    const words = Array.from(
      text.querySelectorAll<HTMLElement>(`.${styles.manifestoWord}`),
    );
    if (!words.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

    let frame = 0;
    let shown = 0;

    /* Only the words that changed state are touched, so a fast flick across
       the section writes a few attributes, not a hundred. */
    const paint = (progress: number) => {
      section.style.setProperty("--ed-about-progress", progress.toFixed(4));

      const next = Math.round(progress * words.length);
      if (next === shown) return;

      if (next > shown) {
        for (let index = shown; index < next; index += 1) words[index].dataset.on = "true";
      } else {
        for (let index = next; index < shown; index += 1) words[index].dataset.on = "false";
      }
      shown = next;
    };

    const update = () => {
      frame = 0;
      const travel = track.getBoundingClientRect().height - stage.offsetHeight;
      if (travel <= 0) {
        paint(1);
        return;
      }
      paint(clamp01(-track.getBoundingClientRect().top / travel));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const revealAll = () => {
      for (const word of words) word.dataset.on = "true";
      shown = words.length;
      section.style.setProperty("--ed-about-progress", "1");
    };

    // Reduced motion keeps the words, the pin and the ink pull are dropped.
    if (reduced.matches) {
      revealAll();
      return;
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const onPreference = () => {
      if (reduced.matches) revealAll();
      else onScroll();
    };
    reduced.addEventListener("change", onPreference);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduced.removeEventListener("change", onPreference);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`${styles.section} ${styles.manifesto}`}
      aria-labelledby="ed-about-title"
    >
      <div ref={trackRef} className={styles.manifestoTrack}>
        <div ref={stageRef} className={styles.manifestoStage}>
          <h2 id="ed-about-title" ref={textRef} className={styles.manifestoText}>
            {WORDS.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className={styles.manifestoWord}>{word}</span>
                {index < WORDS.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>

          <p className={styles.manifestoLabel}>{editorial.about.label}</p>

          <div className={styles.manifestoCue} aria-hidden="true">
            <span className={styles.manifestoCueRail}>
              <span className={styles.manifestoCueFill} />
            </span>
            <svg viewBox="0 0 12 16" className={styles.manifestoCueArrow}>
              <path
                d="M6 1v13M1.5 10.5 6 15l4.5-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
