import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { HeroPortrait } from "@/components/hero-portrait";
import { hero, brand } from "@/lib/content";

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-3 ${className}`}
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
  return (
    <section id="home" className="shell pt-3 sm:pt-4">
      <div className="relative overflow-hidden rounded-[14px] bg-paper text-paper-ink">
        {/* faint inner vignette so the light panel reads as film, not flat white */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,0.55),transparent_60%)]"
        />

        <div className="relative flex flex-col px-4 pb-4 pt-4 sm:px-7 sm:pb-6 sm:pt-6 lg:px-9 lg:pb-8 lg:pt-7">
          <SiteNav />

          <div className="mt-9 grid grid-cols-1 items-stretch gap-8 pb-3 sm:mt-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-start md:gap-x-7 lg:mt-16 lg:grid-cols-[minmax(0,1.16fr)_auto_minmax(0,0.84fr)] lg:gap-8">
            {/* ── Left: headline, description, CTA, floating stats ── */}
            <div className="max-md:contents md:col-start-1 md:row-span-2 md:flex md:flex-col md:justify-between md:gap-8 lg:row-span-1 lg:order-1">
              <div className="order-1 lg:order-none">
                <p className="t-micro mb-3.5 flex items-center gap-1.5 text-paper-muted">
                  <span aria-hidden="true" className="text-[7px]">
                    ●
                  </span>
                  {brand.claim}
                </p>
                <h1 className="t-hero">
                  <span className="block">{hero.headline[0]}</span>
                  <span className="flex items-start gap-1">
                    {hero.headline[1]}
                    <sup className="mt-1 text-[10px] font-medium tracking-[0.02em] text-paper-ink/70 sm:mt-1.5">
                      {hero.edition}
                    </sup>
                  </span>
                </h1>
                <p className="mt-6 max-w-[285px] text-[13.5px] leading-[1.55] tracking-[-0.01em] text-paper-muted">
                  {hero.supporting}
                </p>
              </div>

              <div className="order-3 lg:order-none">
                <p className="t-micro flex items-center gap-1.5 text-paper-muted">
                  <span aria-hidden="true" className="text-[7px]">
                    ●
                  </span>
                  {hero.aboutLabel}
                </p>
                <p className="mt-3 max-w-[272px] text-[12.5px] leading-[1.6] text-paper-ink/85">
                  {hero.about}
                </p>
                <Link
                  href={hero.primaryCta.href}
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-paper-ink px-5 py-3 text-[11.5px] font-medium tracking-[0.02em] text-paper transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-paper-ink/85"
                >
                  {hero.primaryCta.label}
                  <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                {/* Floating information cards */}
                <div className="mt-6 flex items-stretch gap-2 lg:mt-9">
                  <div className="flex w-[162px] flex-col justify-between rounded-[6px] border border-paper-line/70 bg-paper/80 p-3 backdrop-blur-md">
                    <p className="text-[27px] font-medium leading-none tracking-[-0.04em]">
                      {hero.stats.primary.value}
                    </p>
                    <p className="mt-2.5 text-[8px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-paper-muted">
                      {hero.stats.primary.label}
                    </p>
                  </div>

                  <div className="flex w-[130px] flex-col justify-between rounded-[6px] bg-paper-ink p-3 text-paper">
                    <div className="flex items-center justify-between gap-1">
                      <span className="relative size-6 shrink-0 overflow-hidden rounded-full">
                        <Image
                          src="/images/avatar.jpg"
                          alt=""
                          fill
                          sizes="24px"
                          className="object-cover object-[60%_40%]"
                        />
                      </span>
                      <span className="text-[19px] font-medium leading-none tracking-[-0.03em]">
                        {hero.stats.secondary.value}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[8px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-paper/60">
                      {hero.stats.secondary.label}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Centre: portrait ── */}
            <div className="relative order-2 flex justify-center md:col-start-2 md:row-start-1 lg:order-2">
              <div className="relative w-full max-w-[400px] lg:w-[25vw] lg:min-w-[272px] lg:max-w-[366px]">
                <HeroPortrait />

                <div className="pointer-events-none absolute inset-x-0 bottom-3.5 flex items-center justify-around px-2 text-[9px] font-medium uppercase tracking-[0.14em] text-paper/85">
                  {hero.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right: status, now-showing teaser ── */}
            <div className="order-4 flex flex-col justify-between gap-7 md:col-start-2 md:row-start-2 md:mt-1 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:order-3 lg:items-end lg:text-right">
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <span className="inline-flex items-center gap-2 rounded-full border border-paper-ink/15 bg-paper/70 px-3.5 py-2 text-[10.5px] font-medium tracking-[0.01em] backdrop-blur-md">
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="size-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <circle cx="8" cy="8" r="5.6" />
                    <path d="M8 4.6v6.8M4.6 8h6.8" />
                  </svg>
                  {hero.statusPill}
                </span>
                <p className="text-[10px] font-medium uppercase leading-[1.65] tracking-[0.14em] text-paper-muted">
                  {hero.availability[0]}
                  <br />
                  <span aria-hidden="true">•</span> {hero.availability[1]}
                </p>
              </div>

              <div className="w-full max-w-[238px]">
                <div className="flex items-center justify-between">
                  <p className="t-micro text-paper-muted">{hero.nowLabel}</p>
                  <span className="rounded-full border border-paper-ink/15 px-2.5 py-1 text-[8.5px] font-medium tracking-[0.08em] text-paper-ink/70">
                    {hero.nowIndex}
                  </span>
                </div>

                <Link
                  href="/work"
                  className="group mt-3 flex items-center gap-2 rounded-full border border-paper-ink/15 bg-paper/60 px-3 py-2 text-[10.5px] font-medium backdrop-blur-md transition-colors duration-300 hover:bg-paper"
                >
                  <svg
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                    className="size-2.5"
                    fill="currentColor"
                  >
                    <path d="M6.9 1 2 6.4h3.1L4.7 11l5.3-5.6H6.9L6.9 1Z" />
                  </svg>
                  {hero.nowChip}
                </Link>

                <Link
                  href="/work#aerocotton"
                  aria-label="AEROCOTTON — industrial digital experience"
                  className="group/card relative mt-3 block overflow-hidden rounded-[6px] aspect-[1.62]"
                >
                  <Image
                    src="/images/work-aerocotton.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 60vw, 238px"
                    className="scale-[1.35] object-cover object-[50%_38%] brightness-[1.45] contrast-[1.05] transition-transform duration-700 group-hover/card:scale-[1.42]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[8.5px] font-medium uppercase tracking-[0.14em] text-white/90">
                    {hero.nowMeta}
                  </span>
                  <span className="absolute bottom-2 right-2 grid size-7 place-items-center rounded-full bg-paper text-paper-ink transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Meta strip under the hero panel ── */}
      <div className="grid grid-cols-2 items-center gap-2 px-1 py-5 text-[9.5px] font-medium uppercase tracking-[0.16em] text-faint sm:grid-cols-3 sm:py-6">
        <span>{hero.meta.left}</span>
        <span className="hidden items-center justify-center gap-1.5 sm:flex">
          {hero.meta.centre}
          <span
            aria-hidden="true"
            className="grid size-3.5 place-items-center rounded-full border border-line text-[7px]"
          >
            ↓
          </span>
        </span>
        <span className="text-right">{hero.meta.right}</span>
      </div>
    </section>
  );
}
