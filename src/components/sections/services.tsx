import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ServicesPanel } from "@/components/services-panel";
import { servicesIntro } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="shell pb-10 pt-24 sm:pt-36 lg:pt-48">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-start lg:gap-16">
        <Reveal>
          <p className="t-micro flex items-center gap-1.5 text-muted">
            <span aria-hidden="true" className="text-[7px]">
              ●
            </span>
            {servicesIntro.label}
          </p>
          <h2 className="t-section mt-5 max-w-[460px]">
            {servicesIntro.heading}
          </h2>
          <Link
            href={servicesIntro.cta.href}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[11.5px] font-medium text-ink transition-colors duration-300 hover:border-ink/40 hover:bg-ink hover:text-page"
          >
            {servicesIntro.cta.label}
            <span aria-hidden="true" className="text-[11px]">
              ↗
            </span>
          </Link>
        </Reveal>

        <Reveal delay={120} className="lg:pt-16">
          <p className="max-w-[430px] text-[13px] leading-[1.75] text-muted">
            {servicesIntro.paragraph}
          </p>
          <ul className="mt-7 flex max-w-[390px] flex-wrap gap-2.5">
            {servicesIntro.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3.5 py-2 text-[11px] font-medium tracking-[0.01em] text-ink/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={80}>
        <ServicesPanel />
      </Reveal>
    </section>
  );
}
