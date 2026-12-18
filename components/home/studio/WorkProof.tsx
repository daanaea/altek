import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import CompareSlider from "./CompareSlider";
import PairFigure from "./PairFigure";
import { Eyebrow, H2, Wrap } from "./ui";
import { FEATURED, PAIRS } from "./work-data";

/** The proof: our own before/after photos, same spot, with the city. */
export default function WorkProof() {
  return (
    <section id="work" className="bg-white py-20 sm:py-28">
      <Wrap>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow n="02">Our work</Eyebrow>
            <H2>Same spot. Before and after.</H2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Every photo here is from our own jobs, shot on site by us. No stock photos, no renders.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <CompareSlider
            before={FEATURED.before}
            after={FEATURED.after}
            beforeAlt={FEATURED.beforeAlt}
            afterAlt={FEATURED.afterAlt}
            className="aspect-[3/4] lg:col-span-7 lg:aspect-auto lg:h-[min(78vh,760px)]"
          />
          <div className="flex flex-col justify-end lg:col-span-5 lg:pb-2">
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-ember-700">{FEATURED.city}, CA</p>
            <h3 className="mt-3 font-studio text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">
              {FEATURED.title}
            </h3>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-muted">{FEATURED.note}</p>
            <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">← Drag the handle to compare →</p>
          </div>
        </div>

        <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {PAIRS.slice(0, 6).map((p, i) => (
            <li key={p.id}>
              <PairFigure before={p.before} after={p.after} beforeAlt={p.beforeAlt} afterAlt={p.afterAlt} />
              <div className="mt-4 flex items-baseline gap-3 border-t border-ink/15 pt-4">
                <span className="font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-studio text-[20px] font-medium tracking-[-0.02em] text-ink">
                    {p.title} <span className="text-muted">· {p.city}</span>
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{p.note}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <Link
          href="/gallery"
          className="group mt-14 inline-flex h-14 items-center gap-6 rounded-[4px] border border-ink/20 px-6 font-semibold text-ink transition hover:border-ink"
        >
          See more of our work
          <LuArrowRight aria-hidden className="h-5 w-5 transition group-hover:translate-x-1" />
        </Link>
      </Wrap>
    </section>
  );
}
