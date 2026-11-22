"use client";

import Image from "next/image";
import { useState } from "react";
import { services } from "@/lib/content";

const ROW_COLUMNS = "lg:grid-cols-[56px_minmax(0,27%)_minmax(0,1fr)_40px]";

function Thumbs({ thumbs, id }: { thumbs: string[]; id: string }) {
  return (
    <div className="flex items-center gap-2 lg:shrink-0 lg:gap-2 xl:gap-3.5">
      {thumbs.map((thumb, index) => (
        <div
          key={`${id}-${index}`}
          className="relative aspect-[1.32] flex-1 overflow-hidden rounded-[4px] bg-paper-2 lg:aspect-auto lg:h-[70px] lg:w-[92px] lg:flex-none xl:h-[102px] xl:w-[136px]"
        >
          <Image
            src={thumb}
            alt=""
            fill
            sizes="(max-width: 1024px) 30vw, 136px"
            className="object-cover grayscale-[0.65]"
          />
        </div>
      ))}
    </div>
  );
}

export function ServicesPanel() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-16 overflow-hidden rounded-[14px] bg-paper text-paper-ink sm:mt-24">
      {services.map((service, index) => {
        const open = openIndex === index;

        return (
          <div
            key={service.id}
            className={`border-b border-paper-line/60 last:border-b-0 ${
              open ? "bg-paper-2/35" : ""
            }`}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={`service-panel-${service.id}`}
                aria-label={service.title}
                id={`service-trigger-${service.id}`}
                className={`grid w-full grid-cols-[36px_minmax(0,1fr)_36px] items-center gap-3 px-5 py-6 text-left transition-colors duration-300 hover:bg-paper-2/50 sm:px-7 lg:gap-7 ${
                  open ? "lg:py-8" : "lg:py-[34px]"
                } ${ROW_COLUMNS}`}
              >
                <span className="text-[10px] font-medium tracking-[0.04em] text-paper-muted">
                  ({service.number})
                </span>

                <span className="t-row">{service.title}</span>

                {/* Description stays visible in every row; open rows add stills beside it. */}
                <span className="col-span-3 flex flex-col gap-3 lg:col-span-1 lg:col-start-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
                  <span className="block max-w-[480px] text-[12px] leading-[1.65] text-paper-muted">
                    {service.description}
                  </span>
                  {open ? (
                    <span className="hidden lg:block">
                      <Thumbs thumbs={service.thumbs} id={`${service.id}-desktop`} />
                    </span>
                  ) : null}
                </span>

                <span
                  aria-hidden="true"
                  className="relative col-start-3 row-start-1 grid size-9 place-items-center justify-self-end rounded-full border border-paper-ink/15 lg:col-start-4"
                >
                  <span className="absolute h-[1px] w-2.5 bg-paper-ink" />
                  <span
                    className={`absolute h-2.5 w-[1px] bg-paper-ink transition-transform duration-500 ${
                      open ? "rotate-90 scale-y-0" : "rotate-0"
                    }`}
                  />
                </span>
              </button>
            </h3>

            {/* Mobile-only expansion: stills below the copy. */}
            <div
              id={`service-panel-${service.id}`}
              role="region"
              aria-labelledby={`service-trigger-${service.id}`}
              className="acc-body grid lg:hidden"
              data-open={open}
            >
              <div>
                <div className="px-5 pb-8 sm:px-7">
                  <Thumbs thumbs={service.thumbs} id={`${service.id}-mobile`} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
