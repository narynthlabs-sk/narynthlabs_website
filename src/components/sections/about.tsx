import Image from "next/image";
import Link from "next/link";
import { EdReveal } from "@/components/editorial/ed-reveal";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

export function About() {
  const { about } = editorial;

  return (
    <section
      id="about"
      className={`${styles.section} ${styles.about}`}
      aria-labelledby="ed-about-title"
    >
      <div className={`shell ${styles.inner}`}>
        <EdReveal className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{about.eyebrow}</span>
          <span className={styles.index}>{about.index}</span>
        </EdReveal>

        <div className={styles.aboutHead}>
          <EdReveal className={styles.head} delay={60}>
            <h2 id="ed-about-title" className={styles.display}>
              <span className={styles.line}>
                <span className={styles.lineInner}>{about.heading.lead}</span>
              </span>
              <span className={styles.line}>
                <span className={styles.lineInner}>
                  <em>{about.heading.em}</em>
                </span>
              </span>
            </h2>
          </EdReveal>

          <EdReveal className={styles.aboutMeta} delay={180}>
            <dl className={styles.aboutMeta}>
              {about.facts.map((fact) => (
                <div key={fact.label} className={styles.metaRow}>
                  <dt className={styles.metaLabel}>{fact.label}</dt>
                  <dd className={styles.metaValue}>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </EdReveal>
        </div>

        <div className={styles.aboutBody}>
          <EdReveal className={styles.aboutCopy} delay={120}>
            <p className={styles.lede}>{about.lede}</p>
            {about.body.map((paragraph) => (
              <p key={paragraph} className={styles.bodyText}>
                {paragraph}
              </p>
            ))}

            <Link href={about.cta.href} className={styles.textLink}>
              {about.cta.label}
              <span aria-hidden="true">↗</span>
            </Link>
          </EdReveal>

          <EdReveal className={styles.aboutMedia} delay={200}>
            <figure className={styles.aboutFigure}>
              <Image
                src={about.image}
                alt={about.alt}
                fill
                sizes="(max-width: 900px) 92vw, (max-width: 1280px) 42vw, 520px"
                className={styles.aboutImg}
              />
            </figure>
            <figcaption className={styles.aboutCaption}>
              {about.caption}
            </figcaption>
          </EdReveal>
        </div>

        <EdReveal className={styles.aboutClosing} delay={80}>
          <p className={styles.aboutClosingText}>{about.philosophy}</p>
        </EdReveal>
      </div>
    </section>
  );
}
