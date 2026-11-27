"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, brand } from "@/lib/content";
import { ThemeToggle } from "@/components/theme-toggle";

/** Concentric fingerprint/ripple glyph used as the single control on the right. */
function RippleGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    >
      <path d="M12 3.9a8.1 8.1 0 0 0-8.1 8.1v2.2" />
      <path d="M12 3.9a8.1 8.1 0 0 1 8.1 8.1v1.9a9 9 0 0 1-.5 2.9" />
      <path d="M12 7.3a4.7 4.7 0 0 0-4.7 4.7v3.7a3.4 3.4 0 0 0 .5 1.8" />
      <path d="M12 7.3a4.7 4.7 0 0 1 4.6 3.8" />
      <path d="M12 10.6a1.4 1.4 0 0 0-1.4 1.4v5.1" />
      <path d="M15.2 15.6v2.3" />
      <path d="M16.6 11.8v3.1c0 1-.2 1.9-.6 2.8" />
      <path d="M12 13.1a2.6 2.6 0 0 0-.4 1.4v3.6" />
    </svg>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(true);

  const closeMenu = (restore = true) => {
    restoreFocus.current = restore;
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        restoreFocus.current = true;
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const items = [
        ...dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((node) => node.offsetParent !== null);
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      if (restoreFocus.current) previouslyFocused?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="nav-pill">
        <Link href="/" className="nav-brand" aria-label={`${brand.name} — home`}>
          <Image
            src="/brand/nz-mark.webp"
            alt=""
            width={360}
            height={164}
            priority
          />
        </Link>

        <nav aria-label="Primary" className="nav-links">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="nav-link"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => {
            restoreFocus.current = true;
            setOpen(true);
          }}
          aria-label="Open menu"
          aria-expanded={open}
          className="nav-icon-btn"
        >
          <RippleGlyph className="size-[23px]" />
        </button>
      </header>

      {/* Menu sheet */}
      <div
        className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div
          onClick={() => closeMenu(true)}
          className={`absolute inset-0 bg-page/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute inset-x-3 top-3 mx-auto w-auto max-w-[420px] rounded-2xl border border-line bg-surface p-5 text-ink transition-all duration-300 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              Menu
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => closeMenu(true)}
              aria-label="Close menu"
              className="grid size-8 place-items-center rounded-full border border-line text-ink"
            >
              <svg viewBox="0 0 16 16" className="size-3" aria-hidden="true">
                <path
                  d="M3 3l10 10M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <ul className="mt-6 flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-line/70 last:border-0">
                <Link
                  href={item.href}
                  onClick={() => closeMenu(false)}
                  className="flex items-center justify-between py-3.5 text-[22px] tracking-[-0.02em]"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-muted">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
              Appearance
            </span>
            <ThemeToggle tone="page" />
          </div>
        </div>
      </div>
    </>
  );
}
