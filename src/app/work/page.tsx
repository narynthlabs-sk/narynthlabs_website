import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { MetricCard } from "@/components/page-blocks";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { work, workPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected Narynth Labs engagements across industry, education, hiring and engineering.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-page pb-2">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:text-page"
      >
        Skip to content
      </a>

      <main id="main">
        <PageHead {...workPage} />

        <section className="shell page-section">
          <Reveal className="flex items-baseline justify-between gap-4">
            <p className="page-label">Engagements</p>
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-faint">
              01 — 04
            </p>
          </Reveal>

          <div className="project-grid mt-6">
            {work.map((project, index) => (
              <Reveal
                as="article"
                key={project.id}
                id={project.id}
                className="project-card"
                delay={index * 70}
              >
                <div className="project-media">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    style={{ objectPosition: project.position }}
                  />
                  <div aria-hidden="true" className="project-veil" />
                  <span className="project-index">({project.number})</span>
                  <ul className="project-tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-info">
                  <div className="project-title-row">
                    <h2 className="project-name">{project.title}</h2>
                    <Link href="/contact" className="project-request">
                      Start something similar
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                  <p className="project-summary">{project.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="shell page-section page-section--end">
          <div className="info-grid">
            {workPage.metrics.map((metric, index) => (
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
      </main>

      <SiteFooter />
    </div>
  );
}
