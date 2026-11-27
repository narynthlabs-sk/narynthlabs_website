import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

const GLYPHS: Record<string, ReactNode> = {
  spark: (
    <path d="M12 4l2.1 5.9L20 12l-5.9 2.1L12 20l-2.1-5.9L4 12l5.9-2.1L12 4Z" />
  ),
  layers: (
    <>
      <path d="M12 4.5 20 9l-8 4.5L4 9l8-4.5Z" />
      <path d="m4 13.4 8 4.5 8-4.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 4.5 18.5 7v5.2c0 3.6-2.6 6.2-6.5 7.3-3.9-1.1-6.5-3.7-6.5-7.3V7L12 4.5Z" />
      <path d="m9.4 12 1.9 1.9 3.4-3.4" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="7.6" />
      <path d="m15 9-1.7 4.3L9 15l1.7-4.3L15 9Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="7.6" />
      <path d="M12 8.2V12l2.5 1.5" />
    </>
  ),
  team: (
    <>
      <circle cx="9.4" cy="10" r="2.6" />
      <path d="M4.6 18c.3-2.6 2.2-4.1 4.8-4.1s4.5 1.5 4.8 4.1" />
      <path d="M15.6 8.2a2.4 2.4 0 0 1 0 4.6M17 13.9c1.7.4 2.7 1.8 2.9 4.1" />
    </>
  ),
};

export function Glyph({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {GLYPHS[name] ?? GLYPHS.spark}
    </svg>
  );
}

/**
 * The thin vertical bar meter from the reference, rendered as a quiet rhythm
 * rather than a chart: uniform bars, varying opacity.
 */
export function SignalBars({ count = 40, seed = 0 }: { count?: number; seed?: number }) {
  return (
    <div aria-hidden="true" className="signal-bars">
      {Array.from({ length: count }, (_, index) => {
        const wave = Math.sin((index + seed) * 0.52) * 0.5 + 0.5;
        return (
          <span
            key={index}
            style={{ opacity: Number((0.16 + wave * 0.74).toFixed(2)) }}
          />
        );
      })}
    </div>
  );
}

type InfoCardProps = {
  title: string;
  items: string[];
  glyph: string;
  tone?: "paper" | "dark";
  delay?: number;
};

export function InfoCard({ title, items, glyph, tone = "paper", delay = 0 }: InfoCardProps) {
  return (
    <Reveal
      className={`info-card${tone === "dark" ? " info-card--dark" : ""}`}
      delay={delay}
    >
      <div className="info-card-head">
        <span className="card-glyph">
          <Glyph name={glyph} />
        </span>
        <h3>{title}</h3>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Reveal>
  );
}

type MetricCardProps = {
  value: string;
  label: string;
  note: string;
  delay?: number;
};

export function MetricCard({ value, label, note, delay = 0 }: MetricCardProps) {
  return (
    <Reveal className="metric-card" delay={delay}>
      <p className="metric-value">{value}</p>
      <div className="metric-body">
        <p className="metric-label">{label}</p>
        <SignalBars seed={Number(value.replace(/\D/g, "")) || 0} />
        <p className="metric-note">{note}</p>
      </div>
    </Reveal>
  );
}
