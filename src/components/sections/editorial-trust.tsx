import Link from "next/link";
import { EdReveal } from "@/components/editorial/ed-reveal";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

export function EditorialTrust() {
  const { trust } = editorial;

  return (
    <section
      id="trust"
      className={`${styles.section} ${styles.trust}`}
      aria-labelledby="ed-trust-title"
    >
      <div className={`shell ${styles.inner}`}>
        <EdReveal className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{trust.eyebrow}</span>
          <span className={styles.index}>{trust.index}</span>
        </EdReveal>

        <div className={styles.trustHead}>
          <EdReveal className={styles.head} delay={60}>
            <h2 id="ed-trust-title" className={styles.display}>
              <span className={styles.line}>
                <span className={styles.lineInner}>{trust.heading.lead}</span>
              </span>
              <span className={styles.line}>
                <span className={styles.lineInner}>
                  <em>{trust.heading.em}</em>
                </span>
              </span>
            </h2>
          </EdReveal>

          <EdReveal className={styles.trustLede} delay={160}>
            <p className={styles.lede}>{trust.lede}</p>
          </EdReveal>
        </div>

        <ul className={styles.trustList}>
          {trust.clients.map((client, index) => (
            <EdReveal
              key={client.client}
              as="li"
              className={styles.trustRow}
              delay={index * 70}
            >
              <span className={styles.index}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.trustClient}>{client.client}</span>
              <span className={styles.trustIndustry}>{client.industry}</span>
              <span className={styles.trustDeliverable}>
                {client.deliverable}
              </span>
            </EdReveal>
          ))}
        </ul>

        <EdReveal className={styles.trustFoot} delay={80}>
          <p className={styles.trustNote}>{trust.note}</p>
          <Link href={trust.cta.href} className={styles.trustCta}>
            {trust.cta.label}
            <span aria-hidden="true">↗</span>
          </Link>
        </EdReveal>
      </div>
    </section>
  );
}
