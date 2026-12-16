import { LuClock, LuMail, LuMessageSquareText, LuPhone } from "react-icons/lu";
import ContactForm from "@/components/forms/ContactForm";
import Container from "@/components/site/Container";
import TrackedLink from "@/components/site/TrackedLink";
import { SITE } from "@/lib/site";

/** Final CTA + the existing lead form (unchanged: same API, same Ads conversion). */
export default function FinalCta() {
  return (
    <section id="contact" className="bg-navy-950 py-20 text-white sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 text-small font-semibold uppercase tracking-[0.14em] text-ember-400">
            <span aria-hidden className="h-px w-6 bg-current" /> Free estimate
          </p>
          <h2 className="font-display text-h2 font-medium text-balance">Tell us what needs fixing</h2>
          <p className="mt-5 max-w-md text-lead text-navy-100">
            Fill out the form, or skip it — call or text a photo. We&apos;ll get back to you with an estimate.
          </p>
          <ul className="mt-10 space-y-5">
            <li>
              <TrackedLink href={SITE.phoneHref} event="call_click" location="final_cta" className="group flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-ember-400 group-hover:bg-ember-500 group-hover:text-navy-950">
                  <LuPhone aria-hidden className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-small text-navy-200">Call</span>
                  <span className="text-xl font-semibold">{SITE.phoneDisplay}</span>
                </span>
              </TrackedLink>
            </li>
            <li>
              <TrackedLink href={SITE.smsHref} event="text_click" location="final_cta" className="group flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-ember-400 group-hover:bg-ember-500 group-hover:text-navy-950">
                  <LuMessageSquareText aria-hidden className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-small text-navy-200">Text a photo</span>
                  <span className="text-xl font-semibold">{SITE.phoneDisplay}</span>
                </span>
              </TrackedLink>
            </li>
            <li>
              <TrackedLink href={`mailto:${SITE.email}`} event="email_click" location="final_cta" className="group flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-ember-400 group-hover:bg-ember-500 group-hover:text-navy-950">
                  <LuMail aria-hidden className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-small text-navy-200">Email</span>
                  <span className="text-xl font-semibold">{SITE.email}</span>
                </span>
              </TrackedLink>
            </li>
            <li className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-ember-400">
                <LuClock aria-hidden className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-small text-navy-200">Hours</span>
                <span className="text-xl font-semibold">{SITE.hours}</span>
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-card bg-white p-6 text-ink shadow-lift sm:p-10">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
