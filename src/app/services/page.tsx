import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/page-head";
import { InfoCard, SignalBars } from "@/components/page-blocks";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { services, servicesPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software engineering, web and app development, AI automation and creative digital design — one studio, end to end.",
};

export default function ServicesPage() {
  const { capabilitiesLabel, engagements } = servicesPage;

  return (
    <div className="min-h-screen bg-page pb-2">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:text-page"
      >
        Skip to content
      </a>

      <main id="main">
        <PageHead {...servicesPage} />

        <section className="shell page-section">
          <Reveal>
            <p className="page-label">Disciplines</p>
          </Reveal>

          <div className="service-list">
            {services.map((service, index) => (
              <Reveal
                as="article"
                key={service.id}
                id={service.id}
                className="service-row"
                delay={index * 60}
              >
                <div className="service-head">
                  <span className="service-number">({service.number})</span>
                  <h2 className="service-title">{service.title}</h2>
                </div>

                <div className="service-body">
                  <p className="service-copy">{service.description}</p>
                  <div className="service-caps">
                    <p className="service-caps-label">{capabilitiesLabel}</p>
                    <ul>
                      {service.capabilities.map((capability) => (
                        <li key={capability}>{capability}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="service-thumbs" aria-hidden="true">
                  {service.thumbs.map((src, thumbIndex) => (
                    <span key={`${src}-${thumbIndex}`} className="service-thumb">
                      <Image src={src} alt="" fill sizes="120px" />
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="shell page-section page-section--end">
          <Reveal>
            <p className="page-label">{engagements.label}</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:items-end lg:gap-12">
              <h2 className="page-h2 max-w-[440px]">{engagements.heading}</h2>
              <p className="page-note">{engagements.copy}</p>
            </div>
          </Reveal>

          <div className="info-grid mt-8">
            {engagements.cards.map((card, index) => (
              <InfoCard
                key={card.title}
                title={card.title}
                items={card.items}
                glyph={card.glyph}
                tone={index === 1 ? "dark" : "paper"}
                delay={index * 80}
              />
            ))}
          </div>

          <Reveal delay={120} className="services-metric">
            <p className="metric-value">{engagements.metric.value}</p>
            <div>
              <p className="metric-label">{engagements.metric.label}</p>
              <SignalBars count={56} seed={2} />
            </div>
            <p className="metric-note">{engagements.metric.note}</p>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
