import Link from "next/link";
import { SiteNav } from "@/components/site-nav";

type MetaItem = { label: string; value: string };

type PageHeadProps = {
  eyebrow: string;
  index: string;
  title: string;
  lead: string;
  action?: { label: string; href: string };
  meta: MetaItem[];
};

/**
 * The opening panel of every interior page. It reuses the home hero's light
 * paper surface so the nav reads identically, then hands the page back to the
 * themed body underneath.
 */
export function PageHead({ eyebrow, index, title, lead, action, meta }: PageHeadProps) {
  return (
    <section className="shell pt-3 sm:pt-4">
      <div className="page-head">
        <div className="relative flex flex-col px-4 pb-10 pt-4 sm:px-7 sm:pb-12 sm:pt-6 lg:px-9 lg:pb-16 lg:pt-7">
          <SiteNav />

          <div className="page-head-grid">
            <div>
              <p className="page-eyebrow">
                <span aria-hidden="true" className="page-eyebrow-square" />
                {eyebrow}
              </p>
              <h1 className="page-title">{title}</h1>
              <p className="page-lead">{lead}</p>
              {action ? (
                <Link href={action.href} className="page-action">
                  {action.label}
                  <span aria-hidden="true" className="text-[11px]">
                    ↗
                  </span>
                </Link>
              ) : null}
            </div>

            <div className="page-head-meta">
              <p className="page-index">{index}</p>
              <dl className="page-meta-list">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
