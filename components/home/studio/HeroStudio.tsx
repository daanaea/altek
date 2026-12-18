import Image from "next/image";
import { LuArrowRight } from "react-icons/lu";
import balcony from "@/assets/work/balcony-rebuild-mission-viejo-after.webp";
import kitchen from "@/assets/work/kitchen-cabinet-painting-irvine-after.webp";
import door from "@/assets/work/front-door-replacement-laguna-beach-after.webp";
import TrackedLink from "@/components/site/TrackedLink";
import { SITE } from "@/lib/site";

const WORK = [
  { img: kitchen, label: "Kitchen cabinets · Irvine", alt: "Kitchen in Irvine with cabinets painted white", pos: "object-[50%_45%]" },
  { img: door, label: "Entry door · Laguna Beach", alt: "Shingle cottage in Laguna Beach with a dark finished entry door", pos: "object-[50%_60%]" },
  { img: balcony, label: "Balcony · Mission Viejo", alt: "Rebuilt second-floor balcony with new white railing in Mission Viejo", pos: "object-[50%_40%]" },
];

/** Home hero (studio direction, approved 2026-12-17): type + our own work, one accent. */
export default function HeroStudio() {
  return (
    <section className="relative bg-ink pb-10 pt-28 text-sand-50 sm:pt-36 lg:pb-14">
      <div className="mx-auto max-w-site px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/10 pb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-sand-300/70 sm:text-[12px]">
          <span>Altek Pro — Handyman</span>
          <span className="hidden sm:inline">Irvine &amp; Orange County, CA</span>
          <span className="ml-auto hidden lg:inline">{SITE.hours}</span>
        </div>

        <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
          <h1 className="font-studio text-[clamp(2.75rem,7.4vw,7.25rem)] font-medium leading-[0.95] tracking-[-0.045em] text-balance lg:col-span-9">
            Honest prices. Meticulous work. <span className="text-ember-400">No&nbsp;surprises.</span>
          </h1>
          <div className="flex flex-col justify-end gap-6 lg:col-span-3 lg:pb-3">
            <p className="text-[17px] leading-relaxed text-sand-200/80 text-pretty">
              Repairs, painting, drywall, doors and cabinets for homes, rentals and businesses. Send a photo — get a
              free estimate.
            </p>
            <div className="flex flex-col gap-3">
              <TrackedLink
                href="/#contact"
                event="request_job_click"
                location="hero_studio"
                className="group inline-flex h-14 items-center justify-between rounded-[4px] bg-ember-500 px-6 font-semibold text-ink transition hover:bg-ember-400"
              >
                Get a free estimate
                <LuArrowRight aria-hidden className="h-5 w-5 transition group-hover:translate-x-1" />
              </TrackedLink>
              <TrackedLink
                href={SITE.smsHref}
                event="text_click"
                location="hero_studio"
                className="group inline-flex h-14 items-center justify-between rounded-[4px] border border-white/20 px-6 font-semibold text-sand-50 transition hover:border-white/50"
              >
                Text us a photo
                <LuArrowRight aria-hidden className="h-5 w-5 transition group-hover:translate-x-1" />
              </TrackedLink>
            </div>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-[1.4fr_1fr] gap-3 sm:grid-cols-[1.6fr_1fr_1fr] sm:gap-4 lg:mt-16">
          {WORK.map((w, i) => (
            <li key={w.label} className={i === 2 ? "hidden sm:block" : ""}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-navy-900 sm:aspect-auto sm:h-[clamp(240px,32vw,440px)]">
                  <Image src={w.img} alt={w.alt} fill placeholder="blur" priority={i === 0} sizes="(min-width:640px) 40vw, 60vw" className={`object-cover ${w.pos}`} />
                </div>
                <figcaption className="mt-3 flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-sand-300/70">
                  <span className="text-ember-400">{String(i + 1).padStart(2, "0")}</span>
                  {w.label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <ul className="mt-10 grid grid-cols-2 gap-y-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-sand-200/80 sm:text-[12px] lg:grid-cols-4">
          <li>Free estimates</li>
          <li>Insured · $1M / $2M</li>
          <li>We confirm every visit</li>
          <li>Homes · Rentals · Business</li>
        </ul>
      </div>
    </section>
  );
}
