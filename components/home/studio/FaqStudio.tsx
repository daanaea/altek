import { LuPlus } from "react-icons/lu";
import { FAQ } from "../home-data";
import { Eyebrow, H2, Wrap } from "./ui";

/** Native <details>: works without JavaScript, keyboard-accessible. */
export default function FaqStudio() {
  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Eyebrow n="08">FAQ</Eyebrow>
          <H2>Questions, answered.</H2>
        </div>
        <div className="border-t border-ink/15 lg:col-span-8">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-ink/15 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-studio text-[19px] font-medium tracking-[-0.015em] text-ink sm:text-[22px]">
                {f.q}
                <LuPlus aria-hidden className="h-5 w-5 shrink-0 text-ink/50 transition group-open:rotate-45 group-open:text-ember-600" />
              </summary>
              <p className="max-w-2xl pb-6 pr-10 text-[16px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
