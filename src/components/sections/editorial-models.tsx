import Link from "next/link";
import { EdReveal } from "@/components/editorial/ed-reveal";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

export function EditorialModels() {
  const { models } = editorial;

  return (
    <section
      id="models"
      className={`${styles.section} ${styles.models}`}
      aria-labelledby="ed-models-title"
    >
      <div className={`shell ${styles.inner}`}>
        <EdReveal className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{models.eyebrow}</span>
          <span className={styles.index}>{models.index}</span>
        </EdReveal>

        <div className={styles.modelsHead}>
          <EdReveal className={styles.head} delay={60}>
            <h2 id="ed-models-title" className={styles.display}>
              <span className={styles.line}>
                <span className={styles.lineInner}>{models.heading.lead}</span>
              </span>
              <span className={styles.line}>
                <span className={styles.lineInner}>
                  <em>{models.heading.em}</em>
                </span>
              </span>
            </h2>
          </EdReveal>

          <EdReveal className={styles.modelsLede} delay={160}>
            <p className={styles.lede}>{models.lede}</p>
          </EdReveal>
        </div>

        <EdReveal delay={100}>
          <table className={styles.modelsTable}>
            <caption className="sr-only">
              What each engagement model includes
            </caption>
            <thead>
              <tr>
                <th scope="col" className={styles.modelsHeadCell}>
                  <span className="sr-only">Included</span>
                </th>
                {models.columns.map((column, index) => (
                  <th key={column} scope="col" className={styles.modelsHeadCell}>
                    <span className={styles.index}>0{index + 1}</span>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {models.rows.map((row) => (
                <tr key={row.label} className={styles.modelsRow}>
                  <th scope="row" className={styles.modelsRowLabel}>
                    {row.label}
                  </th>
                  {row.values.map((value, index) => (
                    <td
                      key={`${row.label}-${index}`}
                      className={styles.modelsCell}
                      data-empty={value === "—" ? "true" : undefined}
                    >
                      {value === "—" ? (
                        <span aria-hidden="true">—</span>
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </EdReveal>

        <div className={styles.modelsTiers}>
          {models.tiers.map((tier, index) => (
            <EdReveal
              key={tier.title}
              className={styles.tier}
              delay={index * 80}
            >
              <span className={styles.tierNumber}>{tier.number}</span>
              <h3 className={styles.tierTitle}>{tier.title}</h3>
              <p className={styles.tierAudience}>{tier.audience}</p>
              <ul className={styles.tierList}>
                {tier.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </EdReveal>
          ))}
        </div>

        <EdReveal className={styles.modelsFoot} delay={90}>
          <Link href={models.cta.href} className={styles.solutionsCta}>
            {models.cta.label}
            <span aria-hidden="true">↗</span>
          </Link>
        </EdReveal>
      </div>
    </section>
  );
}
