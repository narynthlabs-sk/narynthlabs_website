import Image from "next/image";
import Link from "next/link";
import { EdReveal } from "@/components/editorial/ed-reveal";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

export function EditorialSolutions() {
  const { solutions } = editorial;

  return (
    <section
      id="solutions"
      className={`${styles.section} ${styles.solutions}`}
      aria-labelledby="ed-solutions-title"
    >
      <div className={`shell ${styles.inner}`}>
        <div className={styles.solutionsSplit}>
          <div className={styles.solutionsIntro}>
            <EdReveal className={styles.eyebrowRow}>
              <span className={styles.eyebrow}>{solutions.eyebrow}</span>
              <span className={styles.index}>{solutions.index}</span>
            </EdReveal>

            <EdReveal className={styles.head} delay={60}>
              <h2 id="ed-solutions-title" className={styles.display}>
                <span className={styles.line}>
                  <span className={styles.lineInner}>{solutions.heading.lead}</span>
                </span>
                <span className={styles.line}>
                  <span className={styles.lineInner}>
                    <em>{solutions.heading.em}</em>
                  </span>
                </span>
              </h2>
            </EdReveal>

            <EdReveal delay={140}>
              <p className={styles.lede}>{solutions.lede}</p>
            </EdReveal>

            <EdReveal className={styles.solutionsFoot} delay={200}>
              <Link href={solutions.cta.href} className={styles.solutionsCta}>
                {solutions.cta.label}
                <span aria-hidden="true">↗</span>
              </Link>
            </EdReveal>
          </div>

          <ul className={styles.solutionsList}>
            {solutions.items.map((item, index) => (
              <EdReveal
                key={item.title}
                as="li"
                className={styles.solutionRow}
                delay={index * 90}
              >
                <div className={styles.solutionBody}>
                  <p className={styles.solutionKicker}>
                    <span>{item.number}</span>
                    {item.audience}
                  </p>
                  <h3 className={styles.solutionTitle}>{item.title}</h3>
                  <p className={styles.solutionCopy}>{item.copy}</p>
                  <p className={styles.solutionPoints}>
                    {item.points.join(" · ")}
                  </p>
                </div>

                <div className={styles.solutionMedia}>
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.audience}`}
                    fill
                    sizes="(max-width: 640px) 64px, 104px"
                    className={styles.solutionThumb}
                  />
                </div>
              </EdReveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
