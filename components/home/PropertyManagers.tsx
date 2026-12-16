import { LuBuilding2 } from "react-icons/lu";
import Container from "@/components/site/Container";
import Button from "@/components/site/Button";
import { SITE } from "@/lib/site";

export default function PropertyManagers() {
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <Container>
        <div className="grid items-center gap-8 rounded-card bg-navy-50 p-8 sm:p-12 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-navy-700 shadow-card">
            <LuBuilding2 aria-hidden className="h-8 w-8" />
          </span>
          <div>
            <h2 className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)] font-medium leading-tight text-ink">
              Property managers &amp; businesses
            </h2>
            <p className="mt-3 max-w-2xl text-body text-muted">
              Repairs, painting and punch lists for rentals, offices and commercial spaces. Repeat clients welcome,
              invoices provided, insured — and scheduling seven days a week.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button href={SITE.phoneHref} variant="secondary" event="call_click" location="pm_strip">
              Call {SITE.phoneDisplay}
            </Button>
            <Button href={`mailto:${SITE.email}`} variant="ghost" event="email_click" location="pm_strip">
              {SITE.email}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
