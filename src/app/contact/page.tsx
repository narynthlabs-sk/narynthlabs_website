import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHead } from "@/components/page-head";
import { InfoCard } from "@/components/page-blocks";
import { SiteFooter } from "@/components/site-footer";
import { contactPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Narynth Labs what you are building. We reply with a clear next step within two working days.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-page pb-2">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:text-page"
      >
        Skip to content
      </a>

      <main id="main">
        <PageHead {...contactPage} />

        <section className="shell page-section">
          <div className="contact-layout">
            <div>
              <p className="page-label">Direct lines</p>
              <dl className="contact-rows mt-5">
                {contactPage.rows.map((row) => (
                  <div key={row.label} className="contact-row">
                    <dt>{row.label}</dt>
                    <dd>
                      {"href" in row && row.href ? (
                        <a href={row.href} className="link-sweep">
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="page-note mt-6">
                If email is easier, write to{" "}
                <a href="mailto:hello@narynthlabs.com" className="link-sweep text-ink">
                  hello@narynthlabs.com
                </a>
                . A short note about the problem is enough to start.
              </p>
            </div>

            <ContactForm />
          </div>
        </section>

        <section className="shell page-section page-section--end">
          <p className="page-label">After you write</p>
          <div className="info-grid--two mt-6">
            {contactPage.next.map((card, index) => (
              <InfoCard
                key={card.title}
                title={card.title}
                items={card.items}
                glyph={card.glyph}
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
