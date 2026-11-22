import { Reveal } from "@/components/reveal";
import { statement } from "@/lib/content";

export function Statement() {
  return (
    <section id="studio" className="shell py-32 sm:py-44 lg:py-60">
      <div className="mx-auto max-w-[1020px] text-center">
        <Reveal>
          <h2 className="t-statement">
            <span className="text-ink">{statement.strong}</span>{" "}
            <span className="text-muted">{statement.soft}</span>
          </h2>
        </Reveal>

        <Reveal delay={140} className="mx-auto mt-16 max-w-[360px] sm:mt-24">
          <p className="text-[13px] leading-[1.8] tracking-[-0.005em] text-ink/85">
            {statement.supporting[0]}
            <br />
            {statement.supporting[1]}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
