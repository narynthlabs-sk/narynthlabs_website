"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

/**
 * Scroll each panel stage occupies, in viewport heights. Mirrored by
 * --wall-advance in the stylesheet — keep the two in step.
 */
const ADVANCE = 0.9;

/**
 * Share of a stage spent travelling. The remainder holds the composition
 * still, so every stage lands before the next one begins.
 */
const TRAVEL = 0.72;

/** Smoothstep: the rail leaves and arrives without a jolt. */
const ease = (t: number) => t * t * (3 - 2 * t);

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);

export function EditorialServices() {
  const { services } = editorial;
  const items = services.items;
  const steps = items.length;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);

  /**
   * The reference slides a deck of full-height sheets: the intro takes the
   * whole stage, then every service enters from the right edge at half
   * width, holds its composition, and leaves beneath the next one. One
   * continuous rail translation drives all of it — no per-panel tweens,
   * nothing to capture from the DOM, and it reverses as the page is
   * scrolled back up.
   */
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const panels = panelRefs.current.filter(
      (panel): panel is HTMLElement => panel !== null,
    );
    if (panels.length !== steps + 1) return;

    const inners = panels.map((panel) =>
      panel.querySelector<HTMLElement>(`.${styles.wallInner}`),
    );

    let stop: (() => void) | null = null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start = () => {
      if (stop) return;
      if (window.innerWidth < 901 || reduced.matches) return;

      section.dataset.wall = "active";
      section.style.setProperty("--wall-panels", String(steps));
      section.style.setProperty("--wall-advance", String(ADVANCE));

      // One half-viewport step, in percent of the rail: the rail is
      // 100% + steps × 50% of the stage wide.
      const unit = (50 / (100 + 50 * steps)) * 100;

      let marked = -1;

      // Only the panel holding the right half of the stage stays in the
      // tab order, so a clipped bay never takes focus.
      const mark = (next: number) => {
        if (next === marked) return;
        marked = next;

        inners.forEach((layer, index) => {
          if (!layer) return;
          if (index === next) layer.removeAttribute("inert");
          else layer.setAttribute("inert", "");
        });

        if (statusRef.current) {
          statusRef.current.textContent =
            next === 0
              ? `${services.eyebrow}: ${services.heading.lead} ${services.heading.em}.`
              : `${items[next - 1].number} — ${items[next - 1].title}.`;
        }
      };

      const draw = () => {
        const rect = track.getBoundingClientRect();
        const distance = rect.height - window.innerHeight;
        const progress = distance <= 0 ? 0 : clamp01(-rect.top / distance);

        // Stage index plus the eased part of the stage that travels.
        const at = progress * steps;
        const stage = Math.min(steps - 1, Math.floor(at));
        const shift = stage + ease(clamp01((at - stage) / TRAVEL));

        section.style.setProperty(
          "--wall-tx",
          `${(-unit * shift).toFixed(4)}%`,
        );
        mark(Math.round(shift));
      };

      draw();
      window.addEventListener("scroll", draw, { passive: true });

      stop = () => {
        window.removeEventListener("scroll", draw);

        delete section.dataset.wall;
        section.style.removeProperty("--wall-panels");
        section.style.removeProperty("--wall-advance");
        section.style.removeProperty("--wall-tx");
        inners.forEach((layer) => layer?.removeAttribute("inert"));

        stop = null;
      };
    };

    const sync = () => {
      if (window.innerWidth >= 901 && !reduced.matches) start();
      else stop?.();
    };

    sync();

    // A resize listener alone misses changes that only reflow the page
    // (an emulated width, a collapsing mobile toolbar), so the track's
    // own size keeps the mode honest too.
    const observer = new ResizeObserver(sync);
    observer.observe(track);

    window.addEventListener("resize", sync);
    reduced.addEventListener("change", sync);

    return () => {
      stop?.();
      observer.disconnect();
      window.removeEventListener("resize", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [items, services, steps]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className={`${styles.section} ${styles.services} ${styles.wall}`}
      aria-label={services.eyebrow}
    >
      <div className={styles.wallTrack} ref={trackRef}>
        <div className={styles.wallViewport}>
          <div className={styles.wallRail}>
            <article
              className={`${styles.wallPanel} ${styles.wallPanelIntro}`}
              data-tone="night"
              ref={(node) => {
                panelRefs.current[0] = node;
              }}
            >
              <div className={styles.wallInner}>
                <div className={styles.wallIntroBody}>
                  <p className={styles.wallTop}>
                    <span className={styles.wallNumber}>{services.index}</span>
                    <span className={styles.wallKicker}>
                      {services.eyebrow}
                    </span>
                  </p>

                  <h2 id="ed-services-title" className={styles.wallTitle}>
                    {services.heading.lead} <em>{services.heading.em}.</em>
                  </h2>

                  <p className={styles.wallCopy}>{services.lede}</p>

                  <div className={styles.wallIntroFoot}>
                    <span className={styles.wallIntroNote}>
                      Scroll to walk the wall
                    </span>
                    <Link href={services.cta.href} className={styles.wallCta}>
                      {services.cta.label}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>

                <ol className={styles.wallContents}>
                  {items.map((item) => (
                    <li key={item.id}>
                      <span className={styles.wallContentsNum}>
                        {item.number}
                      </span>
                      <span className={styles.wallContentsTitle}>
                        {item.title}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>

            {items.map((item, index) => (
              <article
                key={item.id}
                className={styles.wallPanel}
                data-tone={index % 2 === 0 ? "light" : "night"}
                ref={(node) => {
                  panelRefs.current[index + 1] = node;
                }}
              >
                <div className={styles.wallInner}>
                  <p className={styles.wallTop}>
                    <span className={styles.wallNumber}>{item.number}</span>
                    <span className={styles.wallKicker}>
                      {item.capabilities[0]}
                    </span>
                  </p>

                  <h3
                    id={`ed-wall-${item.id}`}
                    className={styles.wallTitle}
                  >
                    <Link href={item.href} className={styles.wallTitleLink}>
                      {item.title}
                    </Link>
                  </h3>

                  <div className={styles.wallMedia}>
                    <img
                      src={item.image}
                      alt=""
                      className={styles.wallImage}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className={styles.wallFoot}>
                    <p className={styles.wallCopy}>{item.description}</p>
                    <p className={styles.wallTags}>
                      {item.capabilities.slice(1).join(" · ")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <p className="sr-only" ref={statusRef} aria-live="polite" />
    </section>
  );
}
