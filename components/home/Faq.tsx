import { LuPlus } from "react-icons/lu";
import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import { FAQ } from "./home-data";

/** Native <details> accordion: works without JavaScript, keyboard-accessible. */
export default function Faq() {
  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="divide-y divide-navy-100 border-y border-navy-100">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-2 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-ink">
                {f.q}
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-navy-100 text-navy-700 transition group-open:rotate-45 group-open:border-ember-500 group-open:bg-ember-500 group-open:text-navy-950">
                  <LuPlus aria-hidden className="h-4 w-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-5 pr-12 text-body text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
