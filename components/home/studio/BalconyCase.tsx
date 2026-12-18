import PairFigure from "./PairFigure";
import { Eyebrow, H2, Wrap } from "./ui";
import { BALCONY } from "./work-data";

/** One job told in three before/after pairs — shows carpentry, not just paint. */
export default function BalconyCase() {
  return (
    <section className="bg-ink py-20 text-sand-50 sm:py-28">
      <Wrap>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow dark n="03">
              Case · {BALCONY.city}, CA
            </Eyebrow>
            <H2 dark>{BALCONY.title}</H2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-sand-200/80 lg:col-span-5 lg:justify-self-end">{BALCONY.intro}</p>
        </div>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-16">
          {BALCONY.steps.map((s, i) => (
            <li key={s.label}>
              <PairFigure
                before={s.before}
                after={s.after}
                beforeAlt={s.beforeAlt}
                afterAlt={s.afterAlt}
                sizes="(min-width: 768px) 16vw, 50vw"
              />
              <p className="mt-4 flex items-baseline gap-3 border-t border-white/15 pt-4 font-mono text-[12px] uppercase tracking-[0.16em] text-sand-200/80">
                <span className="text-ember-400">{String(i + 1).padStart(2, "0")}</span>
                {s.label}
              </p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}
