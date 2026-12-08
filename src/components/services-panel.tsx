"use client";

import Image from "next/image";
import { useState } from "react";
import { services } from "@/lib/content";

function Thumbs({ thumbs, id }: { thumbs: string[]; id: string }) {
  return (
    <div className="svc-thumbs">
      {thumbs.map((thumb, index) => (
        <div key={`${id}-${index}`} className="svc-thumb">
          <Image src={thumb} alt="" fill sizes="(max-width: 1024px) 30vw, 136px" />
        </div>
      ))}
    </div>
  );
}

export function ServicesPanel() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="svc">
      {services.map((service, index) => {
        const open = openIndex === index;

        return (
          <div key={service.id} className="svc-item" data-open={open}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={`service-panel-${service.id}`}
                aria-label={service.title}
                id={`service-trigger-${service.id}`}
                className="svc-trigger"
              >
                <span className="svc-num">({service.number})</span>
                <span className="svc-title">{service.title}</span>
                <span className="svc-description">{service.description}</span>
                <span aria-hidden="true" className="svc-plus">
                  <span />
                  <span className={open ? "is-open" : ""} />
                </span>
              </button>
            </h3>

            <div
              id={`service-panel-${service.id}`}
              role="region"
              aria-labelledby={`service-trigger-${service.id}`}
              className="acc-body svc-body"
              data-open={open}
            >
              <div>
                <div className="svc-body-inner">
                  <Thumbs thumbs={service.thumbs} id={service.id} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
