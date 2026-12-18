import Image from "next/image";
import Link from "next/link";
import { LuMessageSquareText, LuPhone } from "react-icons/lu";
import before from "@/assets/home/ba-cabinets-before.webp";
import after from "@/assets/home/ba-cabinets-after.webp";
import drywall from "@/assets/home/drywall-repair.webp";
import Button from "@/components/site/Button";
import { SITE } from "@/lib/site";
import BeforeAfter from "../BeforeAfter";
import { SERVICES } from "../home-data";

/** SKETCH — "workshop" direction: the work itself on the first screen. */
export default function HeroWorkshop() {
  return (
    <section className="relative overflow-hidden bg-sand-50 pb-16 pt-28 sm:pt-32 lg:pb-20">
      {/* faint workbench grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(rgba(36,69,103,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(36,69,103,0.06)_1px,transparent_1px)] [background-size:32px_32px]"
      />
      <div className="relative mx-auto grid w-full max-w-site gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-10">
        <div className="flex min-w-0 flex-col justify-center">
          <p className="mb-5 inline-flex items-center gap-2.5 font-work text-[13px] font-bold uppercase tracking-[0.14em] text-navy-700">
            <span aria-hidden className="h-3 w-3 bg-ember-500" />
            Handyman · Irvine &amp; Orange County
          </p>

          <h1 className="font-work text-[clamp(2.6rem,6vw,5.25rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.01em] text-navy-950 [font-variation-settings:'wdth'_75]">
            Honest prices.
            <br />
            Meticulous work.
            <br />
            <span className="text-ember-600">No surprises.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lead text-muted text-pretty">
            Drywall, painting, doors, cabinets, TV mounting and the fixes on your list — for homes, rentals and
            businesses across Orange County. Text us a photo, get a free estimate.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/#contact" size="lg" event="request_job_click" location="hero_workshop" className="!rounded-md">
              Get a Free Estimate
            </Button>
            <Button href={SITE.smsHref} size="lg" variant="secondary" event="text_click" location="hero_workshop" className="!rounded-md">
              <LuMessageSquareText aria-hidden className="h-5 w-5" /> Text Us a Photo
            </Button>
          </div>
          <a href={SITE.phoneHref} className="mt-4 inline-flex items-center gap-2 text-small font-semibold text-navy-800 hover:text-ember-700">
            <LuPhone aria-hidden className="h-4 w-4 text-ember-600" /> Or call {SITE.phoneDisplay}
          </a>

          <div className="mt-10">
            <p className="mb-3 font-work text-[12px] font-bold uppercase tracking-[0.16em] text-muted">What we fix</p>
            <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {SERVICES.map((s) => (
                <li key={s.title} className="shrink-0">
                  <Link
                    href={s.href}
                    className="inline-flex h-9 items-center rounded-md border border-navy-200 bg-white px-3 text-[14px] font-semibold text-navy-900 transition hover:border-ember-500 hover:text-ember-700"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-[560px] lg:mt-4">
          <BeforeAfter
            before={before}
            after={after}
            beforeAlt="Before: oak kitchen cabinets"
            afterAlt="After: the same cabinets refinished in white"
            className="aspect-[4/5] w-full !rounded-md shadow-lift"
          />
          <p className="mt-3 flex items-center justify-end gap-4 sm:pl-44 lg:pl-40 font-work text-[13px] font-bold uppercase tracking-[0.12em] text-navy-800">
            <span>Cabinet refinishing</span>
            <span className="text-muted">Drag to compare ↔</span>
          </p>

          {/* work-in-progress card */}
          <figure className="absolute -left-6 -bottom-6 hidden w-40 rotate-[-3deg] overflow-hidden rounded-md border-4 border-white bg-white shadow-lift sm:block lg:-left-16 lg:w-44">
            <Image src={drywall} alt="Drywall taped and mudded along a staircase, work in progress" placeholder="blur" sizes="208px" className="aspect-[4/5] object-cover" />
            <figcaption className="bg-navy-950 px-2.5 py-1.5 font-work text-[11px] font-bold uppercase tracking-[0.12em] text-white">
              In progress · Drywall
            </figcaption>
          </figure>
        </div>
      </div>

      {/* tape-measure edge */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-3 bg-ember-500 [background-image:repeating-linear-gradient(90deg,rgba(14,28,43,0.55)_0_2px,transparent_2px_16px)] [background-size:100%_55%] [background-repeat:repeat-x]"
      />
    </section>
  );
}
