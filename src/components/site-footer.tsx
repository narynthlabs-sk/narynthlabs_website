import { BackToTop } from "@/components/back-to-top";
import { Reveal } from "@/components/reveal";
import { brand, footer } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer id="contact" className="shell scroll-mt-6 pt-24 sm:pt-36">
      <div className="border-t border-line pt-12 sm:pt-16">
        <Reveal className="grid gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,0.7fr)] lg:gap-16">
          <div>
            <p className="t-micro text-faint">{footer.navLabel}</p>
            <nav aria-label="Footer" className="mt-4">
              <ul className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[14px] tracking-[-0.01em]">
                {footer.nav.map((item, index) => (
                  <li key={item.href} className="flex items-center gap-1.5">
                    <a href={item.href} className="link-sweep">
                      {item.label}
                    </a>
                    {index < footer.nav.length - 1 && (
                      <span aria-hidden="true" className="text-faint">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <p className="mt-9 max-w-[350px] text-[14px] leading-[1.6] tracking-[-0.01em] text-ink/85">
              {footer.statement}
            </p>
          </div>

          <div>
            <p className="t-micro text-faint">{footer.contactLabel}</p>
            <ul className="mt-5 space-y-2.5 text-[14px] tracking-[-0.01em]">
              <li>
                <a href={`mailto:${footer.email}`} className="link-sweep">
                  {footer.email}
                </a>
              </li>
              <li className="text-muted">{footer.location}</li>
            </ul>
            <a
              href={footer.contactCta.href}
              className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink transition-opacity duration-300 hover:opacity-60"
            >
              {footer.contactCta.label}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div>
            <p className="t-micro text-faint">{footer.socialLabel}</p>
            <ul className="mt-5 space-y-2.5 text-[14px] tracking-[-0.01em]">
              {footer.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Oversized wordmark */}
        <Reveal delay={80} className="wordmark-row mt-24 overflow-hidden sm:mt-32">
          <p
            className="wordmark select-none whitespace-nowrap border-b border-line pb-2 text-ink sm:pb-3"
            aria-label={brand.displayName}
          >
            {brand.displayName}
          </p>
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4 py-7 text-[9.5px] font-medium uppercase tracking-[0.12em] text-faint">
          <span>{footer.legal.copyright}</span>
          <div className="order-3 flex items-center gap-5 sm:order-none">
            <a
              href={footer.legal.links[0].href}
              className="transition-colors duration-300 hover:text-ink"
            >
              {footer.legal.links[0].label}
            </a>
            <BackToTop />
          </div>
          <span className="order-2 text-right sm:order-none">
            {footer.legal.links[1].label}
          </span>
        </div>
      </div>
    </footer>
  );
}
