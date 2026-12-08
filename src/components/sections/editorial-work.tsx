import Image from "next/image";
import Link from "next/link";
import { EdReveal } from "@/components/editorial/ed-reveal";
import { work } from "@/lib/content";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

export function EditorialWork() {
  const section = editorial.work;

  return (
    <section id="work" className={styles.work} aria-labelledby="ed-work-title">
      <div className={`shell ${styles.inner}`}>
        <EdReveal className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{section.eyebrow}</span>
          <span className={styles.index}>{section.index}</span>
        </EdReveal>

        <div className={styles.caseHead}>
          <EdReveal className={styles.head} delay={60}>
            <h2 id="ed-work-title" className={styles.display}>
              <span className={styles.line}>
                <span className={styles.lineInner}>{section.heading.lead}</span>
              </span>
              <span className={styles.line}>
                <span className={styles.lineInner}>
                  <em>{section.heading.em}</em>
                </span>
              </span>
            </h2>
          </EdReveal>

          <EdReveal delay={160}>
            <p className={styles.lede}>{section.lede}</p>
          </EdReveal>
        </div>

        <div className={styles.caseList}>
          {work.map((project, index) => {
            const facts = section.facts[project.id] ?? [];
            const wide = index % 3 === 0;

            return (
              <article
                key={project.id}
                className={`${styles.case} ${wide ? styles.caseWide : styles.caseNarrow}`}
              >
                <EdReveal delay={40}>
                  <Link
                    href={`/work#${project.id}`}
                    className={styles.caseCard}
                    aria-label={`${section.readMore} — ${project.title}`}
                  >
                    <div className={styles.caseMedia}>
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 760px) 92vw, 54vw"
                        style={{ objectPosition: project.position }}
                        className={styles.caseImage}
                      />
                    </div>

                    <div className={styles.caseStrip}>
                      <div className={styles.caseRow}>
                        <h3 className={styles.caseClient}>{project.title}</h3>
                        <span className={styles.caseRoute} aria-hidden="true">
                          <em />
                        </span>
                        <span className={styles.caseDeliverable}>
                          {facts[1]?.value ?? project.tags[0]}
                        </span>
                      </div>

                      <div className={styles.caseRow}>
                        <span className={styles.caseMeta}>
                          {facts[0]?.value ?? project.tags[0]}
                        </span>
                        <span className={styles.caseMetaEnd}>{section.year}</span>
                      </div>
                    </div>
                  </Link>

                  <div className={styles.caseAside}>
                    <p className={styles.workSummary}>{project.summary}</p>
                    <Link
                      href={`/work#${project.id}`}
                      className={styles.workLink}
                      aria-label={`${section.readMore} — ${project.title}`}
                    >
                      {section.readMore}
                      <span className={styles.workArrow} aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  </div>
                </EdReveal>
              </article>
            );
          })}
        </div>

        <EdReveal className={styles.workFoot} delay={60}>
          <Link href={section.cta.href} className={styles.workCta}>
            {section.cta.label}
            <span aria-hidden="true">↗</span>
          </Link>
        </EdReveal>
      </div>
    </section>
  );
}
