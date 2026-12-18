import TrackedLink from "@/components/site/TrackedLink";
import { SITE } from "@/lib/site";
import PairFigure from "./PairFigure";
import { Eyebrow, H2, Wrap } from "./ui";
import { BUSINESS } from "./work-data";

/** Property managers & businesses — real commercial jobs (owner OK'd showing both, 2026-12-17). */
export default function BusinessStudio() {
  return (
    <section id="business" className="bg-ink py-20 text-sand-50 sm:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Eyebrow dark n="06">
            Property managers &amp; business
          </Eyebrow>
          <H2 dark>Rentals, offices, restaurants.</H2>
          <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-sand-200/80">
            Repairs, painting and punch lists for rentals and commercial spaces. Repeat clients welcome, invoices
            provided, insured, seven days a week.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <TrackedLink
              href={SITE.phoneHref}
              event="call_click"
              location="business_studio"
              className="inline-flex h-12 items-center rounded-[4px] bg-ember-500 px-5 font-semibold text-ink transition hover:bg-ember-400"
            >
              Call {SITE.phoneDisplay}
            </TrackedLink>
            <TrackedLink
              href={`mailto:${SITE.email}`}
              event="email_click"
              location="business_studio"
              className="inline-flex h-12 items-center rounded-[4px] border border-white/20 px-5 font-semibold text-sand-50 transition hover:border-white/50"
            >
              {SITE.email}
            </TrackedLink>
          </div>
        </div>

        <ul className="grid gap-10 sm:grid-cols-2 sm:gap-6 lg:col-span-8">
          {BUSINESS.map((b) => (
            <li key={b.title}>
              <PairFigure before={b.before} after={b.after} beforeAlt={b.beforeAlt} afterAlt={b.afterAlt} sizes="(min-width: 1024px) 18vw, 50vw" />
              <div className="mt-4 border-t border-white/15 pt-4">
                <h3 className="font-studio text-[20px] font-medium tracking-[-0.02em]">
                  {b.title} <span className="text-sand-300/60">· {b.city}</span>
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-sand-200/70">{b.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
