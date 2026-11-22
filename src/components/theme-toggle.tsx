"use client";

import { useTheme } from "@/components/theme-provider";

/**
 * Sun / moon switch. Both glyphs are rendered and cross-faded by CSS off the
 * `data-theme` attribute, so the control never mismatches during hydration.
 */
export function ThemeToggle({ tone = "paper" }: { tone?: "paper" | "page" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const shell =
    tone === "paper"
      ? "border-paper-line/70 text-paper-ink hover:bg-paper-ink hover:text-paper"
      : "border-line text-ink hover:bg-ink hover:text-page";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`group relative grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${shell}`}
    >
      <span className="relative block size-4">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="absolute inset-0 size-4 opacity-0 transition-all duration-300 [transform:rotate(-70deg)_scale(0.6)] [[data-theme=light]_&]:opacity-100 [[data-theme=light]_&]:[transform:rotate(0deg)_scale(1)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4.4" />
          <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.55 1.55M17.05 17.05l1.55 1.55M18.6 5.4l-1.55 1.55M6.95 17.05 5.4 18.6" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="absolute inset-0 size-4 transition-all duration-300 [transform:rotate(0deg)_scale(1)] [[data-theme=light]_&]:opacity-0 [[data-theme=light]_&]:[transform:rotate(70deg)_scale(0.6)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.3 14.6A8.6 8.6 0 0 1 9.4 3.7a8.6 8.6 0 1 0 10.9 10.9Z" />
        </svg>
      </span>
    </button>
  );
}
