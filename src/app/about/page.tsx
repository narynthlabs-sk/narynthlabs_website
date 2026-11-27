import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/page-head";
import { InfoCard, MetricCard } from "@/components/page-blocks";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { aboutPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Narynth Labs is a remote-first engineering studio building software, platforms and experiences for ambitious teams.",
};

export default function AboutPage() {
  const { profile, principles, numbers, statement } = aboutPage;

  return (
    <div className="min-h-screen bg-page pb-2">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:text-page"
      >
        Skip to content
      </a>

      <main id="main">
        <PageHead {...aboutPage} />

        <section className="shell page-section">
          <div className="about-grid">
            <div>
              <Reveal className="profile-card">
                <Image
                  src={profile.image}
                  alt={profile.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 44vw"
                />
                <div aria-hidden="true" className="profile-veil" />
                <p className="profile-label">{profile.label}</p>
                <span className="profile-chip">{profile.chip}</span>
                <div className="profile-caption">
                  <p className="profile-name">{profile.name}</p>
                  <p className="profile-role">{profile.role}</p>
                </div>
              </Reveal>
              <p className="page-note mt-4">{profile.copy}</p>
            </div>

            <div className="about-cards">
              {principles.map((card, index) => (
                <InfoCard
                  key={card.title}
                  title={card.title}
                  items={card.items}
                  glyph={card.glyph}
                  delay={index * 90}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="shell page-section">
          <Reveal>
            <p className="page-label">{numbers.label}</p>
            <h2 className="page-h2 mt-4 max-w-[520px]">{numbers.heading}</h2>
          </Reveal>

          <div className="info-grid mt-8">
            {numbers.metrics.map((metric, index) => (
              <MetricCard
                key={metric.label}
                value={metric.value}
                label={metric.label}
                note={metric.note}
                delay={index * 80}
              />
            ))}
          </div>
        </section>

        <section className="shell page-section page-section--end">
          <Reveal className="page-statement">
            <strong>{statement.strong}</strong>{" "}
            <span className="page-statement-soft">{statement.soft}</span>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
