import { LuMapPin } from "react-icons/lu";
import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import { OTHER_CITIES, PRIMARY_CITIES } from "@/lib/site";

export default function ServiceAreas() {
  return (
    <section id="areas" className="bg-sand-50 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <SectionHeading
          eyebrow="Service areas"
          title="Based in Irvine. Working across Orange County."
          intro="Most of our jobs are in Irvine and South Orange County. For farther cities, call or text us about your project."
        />
        <div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {PRIMARY_CITIES.map((c) => (
              <li key={c} className="flex items-center gap-3 border-b border-sand-200 py-4 text-lg font-medium text-ink">
                <LuMapPin aria-hidden className="h-5 w-5 shrink-0 text-ember-600" />
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-small leading-relaxed text-muted">
            Also serving {OTHER_CITIES.join(", ")} and other Orange County cities.
          </p>
        </div>
      </Container>
    </section>
  );
}
