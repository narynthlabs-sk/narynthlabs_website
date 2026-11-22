"use client";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      aria-label="Back to top"
      className="group inline-flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:text-ink"
    >
      Back to top
      <span className="grid size-4 place-items-center rounded-full border border-line transition-transform duration-300 group-hover:-translate-y-0.5">
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className="size-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9.5v-7M3 5.5l3-3 3 3" />
        </svg>
      </span>
    </button>
  );
}
