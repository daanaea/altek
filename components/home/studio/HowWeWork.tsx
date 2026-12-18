import TrackedLink from "@/components/site/TrackedLink";
import { SITE } from "@/lib/site";
import { STEPS, WHY } from "../home-data";
import { Eyebrow, H2, Wrap } from "./ui";

/** Process + standards. Only owner-confirmed claims (see REDESIGN_NOTES "Decisions"). */
export default function HowWeWork() {
  return (
    <section id="process" className="bg-sand-50 py-20 sm:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Eyebrow n="04">How we work</Eyebrow>
          <H2>No surprises, step by step.</H2>
          <TrackedLink
            href={SITE.smsHref}
            event="text_click"
            location="process_studio"
            className="mt-8 inline-flex h-12 items-center rounded-[4px] bg-ink px-5 font-semibold text-sand-50 transition hover:bg-navy-900"
          >
            Text us a photo — {SITE.phoneDisplay}
          </TrackedLink>
        </div>

        <div className="lg:col-span-8">
          <ol className="border-t border-ink/15">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-[4rem_1fr_1.3fr] sm:gap-6">
                <span className="font-mono text-[12px] text-ember-700">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-studio text-[22px] font-medium tracking-[-0.02em] text-ink">{s.title}</h3>
                <p className="text-[16px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>

          <ul className="mt-14 grid gap-px overflow-hidden rounded-[4px] bg-ink/10 sm:grid-cols-2">
            {WHY.map((w) => (
              <li key={w.title} className="bg-sand-50 p-6 sm:p-8">
                <h3 className="font-mono text-[12px] uppercase tracking-[0.16em] text-ink">{w.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}
