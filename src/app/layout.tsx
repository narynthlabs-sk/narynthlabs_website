import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const editorialSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-editorial-serif",
  display: "swap",
  fallback: ["Georgia", "Iowan Old Style", "Palatino Linotype", "Times New Roman", "serif"],
});

const generalSans = localFont({
  src: [
    { path: "./fonts/general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/general-sans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/general-sans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/general-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Helvetica Neue", "Arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://narynthlabs.com"),
  title: {
    default: "Narynth Labs — Engineering the future of digital experiences",
    template: "%s — Narynth Labs",
  },
  description:
    "Narynth Labs builds intelligent software, powerful digital platforms and exceptional digital experiences — engineering, product design, AI and automation.",
  keywords: [
    "software engineering",
    "product design",
    "web application development",
    "AI automation",
    "digital product studio",
  ],
  openGraph: {
    title: "Narynth Labs — Engineering the future of digital experiences",
    description:
      "Intelligent software, digital platforms and exceptional experiences for ambitious businesses.",
    type: "website",
    siteName: "Narynth Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Narynth Labs",
    description: "Engineering the future of digital experiences.",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark light",
};

/**
 * Applies the stored (or system) theme before first paint.
 * Keeps the page from flashing the wrong palette on load.
 */
const themeBootstrap = `(function(){document.documentElement.classList.add("js");var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var force=window.location.search.indexOf("intro")>=0;try{if(!force&&(reduce||sessionStorage.getItem("narynth-intro")==="seen"))document.documentElement.classList.add("intro-skip");var stored=localStorage.getItem("narynth-theme");var system=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";var theme=stored==="light"||stored==="dark"?stored:system;document.documentElement.setAttribute("data-theme",theme);document.documentElement.style.colorScheme=theme;}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${generalSans.variable} ${editorialSerif.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className="min-h-full antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
