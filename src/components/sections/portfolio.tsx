import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { work } from "@/lib/content";

export function Portfolio() {
  return (
    <section id="work" className="shell py-24 sm:py-32 lg:py-40">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {work.map((project, index) => (
          <Reveal key={project.id} delay={index * 90}>
            <Link
              href={`/work#${project.id}`}
              aria-label={`${project.title} — ${project.tags.join(", ")}. View it on the work page.`}
              className="group relative block aspect-[1.34] overflow-hidden rounded-[10px] bg-surface lg:aspect-[1.84]"
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 620px"
                style={{ objectPosition: project.position }}
                className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent transition-opacity duration-500 group-hover:from-black/75"
              />

              <div className="absolute inset-x-5 bottom-6 flex items-end justify-between gap-3 sm:inset-x-7 sm:bottom-7">
                <div>
                  <p className="text-[16px] font-medium tracking-[0.02em] text-white">
                    {project.title}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[3px] border border-white/25 bg-white/10 px-2.5 py-1.5 text-[9px] font-medium uppercase tracking-[0.1em] text-white/95 backdrop-blur-sm"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 translate-y-1.5 place-items-center rounded-full bg-white/90 text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="size-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4.5 11.5 11.5 4.5M5.6 4.5h5.9v5.9" />
                  </svg>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
