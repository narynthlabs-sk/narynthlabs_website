import { IntroShell } from "@/components/intro/intro-shell";
import { Hero } from "@/components/sections/hero";
import { Statement } from "@/components/sections/statement";
import { Trust } from "@/components/sections/trust";
import { Services } from "@/components/sections/services";
import { Portfolio } from "@/components/sections/portfolio";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <IntroShell>
      <div className="min-h-screen bg-page pb-2">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:text-page"
        >
          Skip to work
        </a>

        <main>
          <Hero />
          <Statement />
          <Trust />
          <Services />
          <Portfolio />
        </main>

        <SiteFooter />
      </div>
    </IntroShell>
  );
}
