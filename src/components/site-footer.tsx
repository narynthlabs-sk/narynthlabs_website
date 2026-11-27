import Image from "next/image";
import Link from "next/link";
import { BackToTop } from "@/components/back-to-top";
import { FooterCta } from "@/components/footer-cta";
import { NewsletterForm } from "@/components/newsletter-form";
import { Reveal } from "@/components/reveal";
import { brand, footer } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer scroll-mt-6">
      <FooterCta />

      <div className="shell footer-body">
        <Reveal className="footer-brand">
          <Image
            src="/brand/nz-mark.webp"
            alt={brand.name}
            width={360}
            height={164}
            className="footer-mark"
          />
        </Reveal>

        <div className="footer-grid">
          {footer.columns.map((column, index) => (
            <Reveal key={column.title} delay={index * 80} className="footer-col">
              <h3 className="footer-col-title">{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link href={link.href}>{link.label}</Link>
                    ) : (
                      <a
                        href={link.href}
                        {...("external" in link && link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal delay={240} className="footer-news">
            <h3 className="footer-news-title">{footer.newsletter.heading}</h3>
            <p className="footer-news-body">{footer.newsletter.body}</p>
            <NewsletterForm />
          </Reveal>
        </div>

        <div className="footer-legal">
          <p>{footer.legal.copyright}</p>
          <div className="footer-legal-links">
            {footer.legal.links.map((label) => (
              <span key={label}>{label}</span>
            ))}
            <BackToTop />
          </div>
        </div>

        <Reveal className="footer-wordmark-row">
          <p
            className="footer-wordmark"
            role="img"
            aria-label={brand.displayName}
          >
            <span aria-hidden="true">{brand.displayName}</span>
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
