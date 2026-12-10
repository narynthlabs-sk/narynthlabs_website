"use client";

import { useState } from "react";
import { EdReveal } from "@/components/editorial/ed-reveal";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

export function EditorialFaq() {
  const { faq } = editorial;
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className={`${styles.section} ${styles.faq}`}
      aria-labelledby="ed-faq-title"
    >
      <div aria-hidden="true" className={styles.faqFrame} />
      <div className={`shell ${styles.faqLayout}`}>
        <div className={styles.faqIntro}>
          <EdReveal className={styles.eyebrowRow}>
            <span className={styles.eyebrow}>{faq.eyebrow}</span>
            <span className={styles.index}>{faq.index}</span>
          </EdReveal>

          <EdReveal className={styles.head} delay={40}>
            <h2 id="ed-faq-title" className={styles.display}>
              <span className={styles.line}>
                <span className={styles.lineInner}>{faq.heading.lead}</span>
              </span>
              <span className={styles.line}>
                <span className={styles.lineInner}>
                  <em>{faq.heading.em}</em>
                </span>
              </span>
            </h2>
          </EdReveal>

          <EdReveal delay={140}>
            <p className={styles.lede}>{faq.lede}</p>
          </EdReveal>
        </div>

        <EdReveal className={styles.faqList} delay={100}>
          {faq.items.map((item, index) => {
            const expanded = open === index;
            return (
              <div
                key={item.question}
                className={styles.faqItem}
                data-open={expanded ? "true" : undefined}
              >
                <h3>
                  <button
                    type="button"
                    id={`ed-faq-question-${index}`}
                    aria-expanded={expanded}
                    aria-controls={`ed-faq-panel-${index}`}
                    data-open={expanded ? "true" : "false"}
                    onClick={() => setOpen(expanded ? -1 : index)}
                    className={styles.faqQuestion}
                  >
                    <span className={styles.index}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.question}</span>
                    <span aria-hidden="true" className={styles.faqToggle} />
                  </button>
                </h3>

                <div
                  id={`ed-faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`ed-faq-question-${index}`}
                  data-open={expanded ? "true" : "false"}
                  className={styles.faqAnswer}
                >
                  <div className={styles.faqAnswerInner}>
                    <p className={styles.faqAnswerText}>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}

          <p className={styles.faqNote}>{faq.note}</p>
        </EdReveal>
      </div>
    </section>
  );
}
