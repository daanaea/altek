import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import Button from "@/components/site/Button";
import { SITE } from "@/lib/site";
import { STEPS } from "./home-data";

export default function Process() {
  return (
    <section id="process" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="How it works" title="From photo to finished in four steps" />
          <Button href={SITE.smsHref} variant="secondary" event="text_click" location="process">
            Text us a photo
          </Button>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-navy-100 pt-6">
              <span aria-hidden className="absolute -top-[2px] left-0 h-[2px] w-12 bg-ember-500" />
              <span aria-hidden className="font-display text-5xl font-medium text-navy-300">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-h3 font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-body text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
