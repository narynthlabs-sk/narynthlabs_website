"use client";

import { useEffect, useState } from "react";

const PLACEHOLDER = {
  weekday: "Friday",
  time: "17:06",
  date: "30 October 2026",
};

/**
 * Renders the visitor's local day/time in the hero meta block.
 * The first render matches the server placeholder, then it fills in live.
 */
export function LocalClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const weekday =
    now?.toLocaleDateString("en-GB", { weekday: "long" }) ?? PLACEHOLDER.weekday;
  const time =
    now?.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }) ?? PLACEHOLDER.time;
  const date =
    now?.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }) ?? PLACEHOLDER.date;

  return (
    <p className="hidden text-right text-[9px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-paper-muted lg:block">
      {weekday}
      <br />
      {time} · {date}
    </p>
  );
}
