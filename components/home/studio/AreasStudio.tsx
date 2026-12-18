import { OTHER_CITIES, PRIMARY_CITIES } from "@/lib/site";
import { Eyebrow, H2, Wrap } from "./ui";

export default function AreasStudio() {
  return (
    <section id="areas" className="bg-sand-50 py-20 sm:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Eyebrow n="07">Service areas</Eyebrow>
          <H2>Based in Irvine. All of Orange County.</H2>
          <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">
            Most of our jobs are in Irvine and South Orange County. For farther cities, call or text us about your
            project.
          </p>
        </div>
        <div className="lg:col-span-8">
          <ol className="grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-10">
            {PRIMARY_CITIES.map((c, i) => (
              <li key={c} className="flex items-baseline gap-4 border-b border-ink/15 py-4">
                <span className="w-6 font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-studio text-[22px] font-medium tracking-[-0.02em] text-ink sm:text-[26px]">{c}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[15px] leading-relaxed text-muted">
            Also serving {OTHER_CITIES.join(", ")} and other Orange County cities.
          </p>
        </div>
      </Wrap>
    </section>
  );
}
