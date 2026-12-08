"use client";

import { useEffect, useRef } from "react";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

/**
 * One wave crosses the whole section. The four checkpoints sit on it,
 * the dot walks it, and one scene holds the presentation area at a
 * time. The scenes share a single band above the wave, and each one
 * sits near its own checkpoint, so the active copy travels left to
 * right with the dot.
 *
 * The route is drawn in the stage's own 1440 × 1000 units: it enters low
 * on the left, rises through Design, dips through Engineering and leaves
 * beyond Launch on the right. The wave lives in the lower part of the
 * stage, which leaves the presentation band above it free for the copy.
 * The stage stretches that space to the width it is given, so the same
 * journey works from a wide desktop to a narrow phone.
 */
const STAGE_WIDTH = 1440;
const STAGE_HEIGHT = 1000;

const JOURNEY_PATH =
  "M 0 800 C 90 812 170 820 250 830 C 330 842 430 740 560 640 C 690 580 830 700 1000 850 C 1080 790 1150 690 1250 660 C 1320 640 1380 630 1440 620";

const CHECKPOINTS = [
  { x: 250, y: 830 },
  { x: 560, y: 640 },
  { x: 1000, y: 850 },
  { x: 1250, y: 660 },
];

/* The dot reaches its last checkpoint and the route completes here;
   the rest of the pin is a short hold before the page moves on. */
const SEQUENCE_END = 0.9;
const SCENE_MARKS = [0, SEQUENCE_END / 3, (SEQUENCE_END * 2) / 3, SEQUENCE_END];

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);

/** The point on the wave nearest a checkpoint, as a fraction of it. */
const nearest = (
  path: SVGPathElement,
  length: number,
  target: { x: number; y: number },
) => {
  let best = 0;
  let distance = Infinity;

  for (let step = 0; step <= 480; step += 1) {
    const fraction = step / 480;
    const point = path.getPointAtLength(fraction * length);
    const dx = point.x - target.x;
    const dy = point.y - target.y;
    const squared = dx * dx + dy * dy;

    if (squared < distance) {
      distance = squared;
      best = fraction;
    }
  }

  return best;
};

export function EditorialProcess() {
  const { process } = editorial;
  const steps = process.steps;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sceneRefs = useRef<(HTMLLIElement | null)[]>([]);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    const dot = dotRef.current;

    if (!section || !stage || !svg || !path || !dot) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      section.dataset.journey = "still";
      return;
    }

    let disposed = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      /* Held once so teardown never reads a ref React has moved on from. */
      const sections = section;
      const wave = path;
      const nodes = nodeRefs.current;
      const scenes = sceneRefs.current.filter(
        (scene): scene is HTMLLIElement => scene !== null,
      );

      sections.dataset.journey = "active";

      const length = wave.getTotalLength();
      const marks = CHECKPOINTS.map((checkpoint) =>
        nearest(wave, length, checkpoint),
      );

      // A checkpoint must stay ahead of the one before it.
      for (let index = 1; index < marks.length; index += 1) {
        if (marks[index] <= marks[index - 1] + 0.05) {
          marks[index] = marks[index - 1] + 0.05;
        }
      }
      marks[marks.length - 1] = Math.min(marks[marks.length - 1], 0.97);

      wave.style.strokeDasharray = `${length}`;
      wave.style.strokeDashoffset = `${length}`;

      const reveals = scenes.map((scene) =>
        Array.from(scene.querySelectorAll<HTMLElement>("[data-reveal]")),
      );

      let announced = -1;

      const announce = (progress: number) => {
        let index = 0;

        for (let step = 1; step < SCENE_MARKS.length; step += 1) {
          if (progress >= SCENE_MARKS[step] - 0.002) index = step;
        }

        if (index === announced) return;
        announced = index;

        if (statusRef.current) {
          statusRef.current.textContent = `${steps[index].number} — ${steps[index].title}.`;
        }
      };

      const paint = (progress: number) => {
        const view = svg.viewBox.baseVal;
        const holder = dot.parentElement;

        if (!holder) return;

        const frame = holder.getBoundingClientRect();
        const box = svg.getBoundingClientRect();

        if (!length || !view.width || !view.height || !box.width) return;

        const clamped = clamp01(progress);
        let fraction = marks[marks.length - 1];

        for (let index = 0; index < SCENE_MARKS.length - 1; index += 1) {
          const start = SCENE_MARKS[index];
          const end = SCENE_MARKS[index + 1];

          if (clamped <= end) {
            const local = (clamped - start) / (end - start);
            fraction =
              marks[index] + (marks[index + 1] - marks[index]) * local;
            break;
          }
        }

        fraction = clamp01(fraction);

        // The drawn stroke leads the dot and completes the route as
        // the dot reaches the final checkpoint.
        const stroke = Math.min(
          1,
          marks[0] + (1 - marks[0]) * (clamped / SEQUENCE_END),
        );

        wave.style.strokeDashoffset = String(length * (1 - stroke));

        const point = wave.getPointAtLength(length * fraction);
        const x = box.left - frame.left + (point.x / view.width) * box.width;
        const y = box.top - frame.top + (point.y / view.height) * box.height;

        dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        dot.dataset.ready = "true";

        // The copy rides the dot's horizontal position, so the text and
        // the dot are one system rather than two parallel animations.
        stage.style.setProperty("--follow-x", `${x}px`);

        nodes.forEach((node, index) => {
          if (!node) return;
          node.dataset.live =
            fraction >= marks[index] - 0.014 ? "true" : "false";
        });
      };

      /* The copy rides the dot, so the handoff has to outrun that
         drift: a full sweep of the body clears it past the edge on
         the way out and brings the next one in from beyond it. */
      const swing = 108;

      scenes.forEach((scene, index) => {
        gsap.set(scene, {
          autoAlpha: index === 0 ? 1 : 0,
          xPercent: index === 0 ? 0 : swing,
        });
        // Discovery is already standing when the section arrives; the
        // later stages reveal their copy as the dot reaches them.
        if (index > 0) {
          gsap.set(reveals[index], { autoAlpha: 0, y: 24 });
        }
      });

      gsap.set(dot, { autoAlpha: 0 });
      dot.style.transform = "translate3d(0, 0, 0) translate(-50%, -50%)";

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sections,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 3.6)}`,
          pin: sections,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onRefresh: (self) => paint(self.progress),
          onUpdate: (self) => {
            paint(self.progress);
            announce(self.progress);
          },
        },
      });

      // The timeline spans the whole scroll; one dot and one stroke are
      // painted from a single progress, including on a refresh.
      timeline.to({}, { duration: 1 }, 0);
      gsap.set(dot, { autoAlpha: 1 });

      scenes.forEach((scene, index) => {
        if (index === 0) return;

        const previous = scenes[index - 1];
        const arrive = SCENE_MARKS[index];
        const depart = Math.max(0, arrive - 0.16);
        const enter = Math.max(0, arrive - 0.15);

        // The outgoing stage leaves towards the left while the next
        // slides in from the right; the arriving stage settles as the
        // dot reaches its checkpoint.
        timeline.to(
          previous,
          {
            autoAlpha: 0,
            xPercent: -swing,
            duration: 0.14,
            ease: "power2.in",
          },
          depart,
        );

        timeline.to(
          scene,
          {
            autoAlpha: 1,
            xPercent: 0,
            duration: 0.15,
            ease: "power2.out",
          },
          enter,
        );

        timeline.to(
          reveals[index],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.06,
            stagger: 0.011,
            ease: "power2.out",
          },
          Math.max(0, enter + 0.05),
        );
      });

      paint(0);
      announce(0);
      ScrollTrigger.refresh();

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);

      cleanup = () => {
        window.removeEventListener("load", refresh);
        timeline.scrollTrigger?.kill();
        timeline.kill();
        wave.style.removeProperty("stroke-dasharray");
        wave.style.removeProperty("stroke-dashoffset");
        dot.style.removeProperty("transform");
        stage.style.removeProperty("--follow-x");
        delete dot.dataset.ready;
        section.removeAttribute("data-journey");
        gsap.set(dot, { clearProps: "opacity,visibility" });
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [steps]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className={`${styles.section} ${styles.journey}`}
      aria-labelledby="ed-process-title"
    >
      <div className={styles.journeyInner}>
        <div className={styles.journeyHead}>
          <p className={styles.eyebrowRow}>
            <span className={styles.eyebrow}>{process.eyebrow}</span>
            <span className={styles.index}>{process.index}</span>
          </p>

          <h2 id="ed-process-title" className={styles.display}>
            <span className={styles.line}>
              <span className={styles.lineInner}>{process.heading.lead}</span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineInner}>
                <em>{process.heading.em}</em>
              </span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineInner}>{process.heading.tail}</span>
            </span>
          </h2>

          <p className={styles.lede}>{process.lede}</p>
        </div>

        <div className={styles.journeyStage} ref={stageRef}>
          <div className={styles.journeyVista} aria-hidden="true">
            <svg
              ref={svgRef}
              className={styles.journeySvg}
              viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
              preserveAspectRatio="none"
              focusable="false"
            >
              <path d={JOURNEY_PATH} className={styles.journeyGhost} />
              <path
                ref={pathRef}
                d={JOURNEY_PATH}
                className={styles.journeyPath}
              />
            </svg>

            {CHECKPOINTS.map((checkpoint, index) => (
              <span
                key={`checkpoint-${index}`}
                className={styles.journeyNode}
                data-live="false"
                ref={(element) => {
                  nodeRefs.current[index] = element;
                }}
                style={{
                  left: `${((checkpoint.x / STAGE_WIDTH) * 100).toFixed(3)}%`,
                  top: `${((checkpoint.y / STAGE_HEIGHT) * 100).toFixed(3)}%`,
                }}
              />
            ))}

            <span ref={dotRef} className={styles.journeyDot} />
          </div>

          <ol
            className={styles.journeyScenes}
            aria-label={`${process.eyebrow}, stage by stage`}
          >
            {steps.map((step, index) => (
              <li
                key={step.number}
                className={styles.journeyScene}
                data-stage={step.number}
                ref={(element) => {
                  sceneRefs.current[index] = element;
                }}
              >
                <div className={styles.journeySceneBody}>
                  <span className={styles.journeySceneNum} data-reveal>
                    {step.number}
                  </span>
                  <h3 className={styles.journeySceneTitle} data-reveal>
                    {step.title}
                  </h3>
                  <p className={styles.journeySceneCopy} data-reveal>
                    {step.copy}
                  </p>
                  <p className={styles.journeyNote} data-reveal>
                    {step.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="sr-only" ref={statusRef} aria-live="polite">
          {steps[0].number} — {steps[0].title}.
        </p>
      </div>
    </section>
  );
}
