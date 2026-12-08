import Image from "next/image";
import { EdReveal } from "@/components/editorial/ed-reveal";
import { EditorialEnquiry } from "@/components/editorial/editorial-enquiry";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

export function EditorialContact() {
  const { contact } = editorial;

  return (
    <section
      id="enquiry"
      className={`${styles.section} ${styles.contact}`}
      aria-labelledby="ed-contact-title"
    >
      <div className={styles.contactBg} aria-hidden="true">
        <Image
          src={contact.image}
          alt={contact.alt}
          fill
          sizes="100vw"
          className={styles.contactImg}
        />
      </div>

      <div className={`shell ${styles.contactInner}`}>
        <EdReveal className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{contact.eyebrow}</span>
          <span className={styles.index}>{contact.index}</span>
        </EdReveal>

        <EdReveal className={styles.head} delay={60}>
          <h2 id="ed-contact-title" className={styles.contactHeading}>
            {contact.heading.lead} <em>{contact.heading.em}</em>{" "}
            {contact.heading.tail}
          </h2>
        </EdReveal>

        <EdReveal delay={140}>
          <p className={styles.lede}>{contact.lede}</p>
        </EdReveal>

        <EdReveal className={styles.contactFormWrap} delay={200}>
          <EditorialEnquiry />
        </EdReveal>

        <EdReveal className={styles.contactMeta} delay={260}>
          <dl className={styles.contactMetaRow}>
            {contact.meta.map((item) => (
              <div key={item.label} className={styles.metaRow}>
                <dt className={styles.contactMetaLabel}>{item.label}</dt>
                <dd className={styles.contactMetaValue}>
                  {"href" in item && item.href ? (
                    <a href={item.href} className={styles.textLink}>
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </EdReveal>

        <EdReveal delay={300}>
          <p className={styles.closing}>{contact.closing}</p>
        </EdReveal>
      </div>
    </section>
  );
}
