"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/reveal";
import { footer } from "@/lib/content";

/** Footer buttons leave the page for external URLs, navigate in-app otherwise. */
function FooterButton({
  href,
  label,
  variant,
}: {
  href: string;
  label: string;
  variant: "solid" | "ghost";
}) {
  const className = `footer-btn footer-btn--${variant}`;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }

  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {label}
    </a>
  );
}

/**
 * Cinematic closing statement. The meadow drifts a few percent against the
 * page as the section crosses the viewport; motion is skipped when the visitor
 * asks for reduced motion.
 */
export function FooterCta() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    if (!section || !media) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      if (rect.bottom < -viewport || rect.top > viewport) return;

      // −1 as the section enters, +1 as it leaves.
      const progress =
        (rect.top + rect.height / 2 - viewport / 2) / (viewport + rect.height);
      media.style.transform = `translate3d(0, ${(progress * 7).toFixed(2)}%, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="footer-cta" aria-labelledby="footer-cta-title">
      <div className="footer-cta-media" ref={mediaRef} aria-hidden="true">
        <Image
          src="/images/footer-meadow.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={82}
        />
      </div>
      <div className="footer-cta-scrim" aria-hidden="true" />

      <div className="shell footer-cta-inner">
        <Reveal className="footer-cta-copy">
          <h2 id="footer-cta-title" className="footer-cta-title">
            {footer.cta.headline.map((line, index) => (
              <span key={line}>
                {line}
                {index < footer.cta.headline.length - 1 && <br />}
              </span>
            ))}
          </h2>
          <p className="footer-cta-text">{footer.cta.body}</p>
        </Reveal>

        <Reveal delay={140} className="footer-cta-actions">
          <FooterButton
            href={footer.cta.primary.href}
            label={footer.cta.primary.label}
            variant="solid"
          />
          <FooterButton
            href={footer.cta.secondary.href}
            label={footer.cta.secondary.label}
            variant="ghost"
          />
        </Reveal>
      </div>
    </section>
  );
}
