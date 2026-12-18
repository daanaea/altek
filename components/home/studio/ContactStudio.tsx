import ContactForm from "@/components/forms/ContactForm";
import TrackedLink from "@/components/site/TrackedLink";
import { SITE } from "@/lib/site";
import { Eyebrow, Wrap } from "./ui";

/** Final CTA + the existing lead form (unchanged: same API, same Google Ads conversion). */
export default function ContactStudio() {
  const rows = [
    { k: "Call", v: SITE.phoneDisplay, href: SITE.phoneHref, event: "call_click" },
    { k: "Text a photo", v: SITE.phoneDisplay, href: SITE.smsHref, event: "text_click" },
    { k: "Email", v: SITE.email, href: `mailto:${SITE.email}`, event: "email_click" },
  ] as const;

  return (
    <section id="contact" className="bg-ink py-20 text-sand-50 sm:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Eyebrow dark n="09">
            Free estimate
          </Eyebrow>
          <h2 className="mt-4 font-studio text-[clamp(2.5rem,5.6vw,5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-balance">
            Tell us what needs <span className="text-ember-400">fixing.</span>
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-sand-200/80">
            Fill out the form, or skip it — call or text us a photo. We reply within 24 hours.
          </p>

          <ul className="mt-10 border-t border-white/15">
            {rows.map((r) => (
              <li key={r.k} className="border-b border-white/15">
                <TrackedLink href={r.href} event={r.event} location="contact_studio" className="group flex items-baseline justify-between gap-4 py-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand-300/70">{r.k}</span>
                  <span className="font-studio text-[20px] font-medium tracking-[-0.02em] transition group-hover:text-ember-400 sm:text-[24px]">{r.v}</span>
                </TrackedLink>
              </li>
            ))}
            <li className="flex items-baseline justify-between gap-4 border-b border-white/15 py-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand-300/70">Hours</span>
              <span className="font-studio text-[20px] font-medium tracking-[-0.02em] sm:text-[24px]">{SITE.hours}</span>
            </li>
          </ul>
        </div>

        <div className="rounded-[4px] bg-white p-6 text-ink sm:p-10 lg:col-span-7">
          <ContactForm />
        </div>
      </Wrap>
    </section>
  );
}
