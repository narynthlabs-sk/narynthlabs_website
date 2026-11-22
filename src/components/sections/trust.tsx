import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { trust } from "@/lib/content";

function Tile({ variant }: { variant: number }) {
  const glyphs = [
    <path key="a" d="M6 17 12 5l6 12H6Z" />,
    <circle key="b" cx="12" cy="12" r="6" />,
    <rect key="c" x="6" y="6" width="12" height="12" rx="1" />,
    <path key="d" d="M12 5.5 18.5 12 12 18.5 5.5 12 12 5.5Z" />,
  ];
  return (
    <span className="grid size-9 place-items-center rounded-full border-2 border-paper bg-paper-ink">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-3.5 text-paper/80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      >
        {glyphs[variant % glyphs.length]}
      </svg>
    </span>
  );
}

export function Trust() {
  return (
    <section className="shell py-8 sm:py-14 lg:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[18px] border border-line">
          {/* Editorial portrait pinned to the right edge */}
          <div className="absolute inset-y-0 right-0 hidden w-[216px] border-l border-line lg:block">
            <Image
              src="/images/trust-portrait.jpg"
              alt="Monochrome editorial portrait of a figure in a dark coat, seen from behind"
              fill
              sizes="216px"
              className="object-cover object-[50%_35%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"
            />
          </div>

          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-12 lg:py-16 lg:pr-[272px]">
            <div className="flex flex-col justify-between gap-10">
              <div className="flex items-start gap-3">
                <h2 className="t-section max-w-[280px]">
                  {trust.heading.lead}
                  <span className="text-muted">{trust.heading.muted}</span>
                  {trust.heading.tail}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-1 hidden grid-cols-2 gap-[3px] rounded-[5px] bg-darkcard p-1.5 sm:grid"
                >
                  {[0, 1, 2, 3].map((dot) => (
                    <span
                      key={dot}
                      className="block size-[3px] rounded-full bg-darkcard-ink/70"
                    />
                  ))}
                </span>
              </div>
              <p className="max-w-[298px] text-[13px] leading-[1.75] text-muted">
                {trust.copy}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Primary metric card — light surface */}
              <div className="flex min-h-[286px] flex-col justify-between rounded-[10px] bg-paper p-6 text-paper-ink">
                <div className="flex -space-x-2">
                  {[0, 1, 2, 3].map((variant) => (
                    <Tile key={variant} variant={variant} />
                  ))}
                </div>
                <div className="mt-14">
                  <p className="text-[23px] font-medium leading-none tracking-[-0.035em]">
                    End-to-end
                  </p>
                  <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.11em] text-paper-muted">
                    {trust.cards.primary.label}
                  </p>
                </div>
                <p className="mt-6 border-t border-paper-line/80 pt-3.5 text-[11.5px] leading-[1.55] text-paper-muted">
                  {trust.cards.primary.note}
                </p>
              </div>

              {/* Recognition-style dark card */}
              <div className="flex min-h-[286px] flex-col justify-between rounded-[10px] bg-darkcard p-6 text-darkcard-ink">
                <div className="flex items-start justify-between">
                  <p className="text-[23px] font-medium leading-none tracking-[-0.035em]">
                    {trust.cards.secondary.value}
                  </p>
                  <span
                    aria-hidden="true"
                    className="grid size-8 place-items-center rounded-full border border-white/15"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4 text-white/70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.1"
                    >
                      <path d="M12 4.5 19 12l-7 7.5L5 12l7-7.5Z" />
                      <path d="M12 8.4 15.4 12 12 15.6 8.6 12 12 8.4Z" />
                    </svg>
                  </span>
                </div>
                <div className="mt-14">
                  <p className="text-[12.5px] font-medium leading-[1.45]">
                    {trust.cards.secondary.label}
                  </p>
                  <p className="mt-2.5 text-[11.5px] leading-[1.55] text-darkcard-muted">
                    {trust.cards.secondary.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
