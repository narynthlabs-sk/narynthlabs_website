import "@/app/home-editorial.css";
import "@/app/home-editorial-sections.css";
import "@/app/home-editorial-showcase.css";
import "@/app/home-editorial-journey.css";
import "@/app/home-editorial-wall.css";
import { IntroShell } from "@/components/intro/intro-shell";
import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { EditorialServices } from "@/components/sections/editorial-services";
import { EditorialWork } from "@/components/sections/editorial-work";
import { EditorialSolutions } from "@/components/sections/editorial-solutions";
import { EditorialProcess } from "@/components/sections/editorial-process";
import { EditorialTrust } from "@/components/sections/editorial-trust";
import { EditorialModels } from "@/components/sections/editorial-models";
import { EditorialFaq } from "@/components/sections/editorial-faq";
import { EditorialContact } from "@/components/sections/editorial-contact";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <IntroShell>
      <div className="min-h-screen bg-page pb-2">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:text-page"
        >
          Skip to work
        </a>

        <main className="home">
          <SiteNav variant="hero" />
          <Hero />

          <div className="home-editorial">
            <About />
            <EditorialServices />
            <EditorialWork />
            <EditorialSolutions />
            <EditorialProcess />
            <EditorialTrust />
            <EditorialModels />
            <EditorialFaq />
            <EditorialContact />
          </div>
        </main>

        <SiteFooter />
      </div>
    </IntroShell>
  );
}
