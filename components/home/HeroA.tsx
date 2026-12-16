import { LuMessageSquareText } from "react-icons/lu";
import hero from "@/assets/home/hero-exterior-portico.webp";
import heroSm from "@/assets/home/hero-exterior-portico-sm.webp";
import Button from "@/components/site/Button";
import { SITE } from "@/lib/site";
import TrustRow from "./TrustRow";
import type { Rating } from "./types";

/** Variant A — full-bleed photo of a real finished job, text on a navy gradient. */
export default function HeroA({ rating }: { rating: Rating }) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy-950 pb-14 pt-32 sm:pb-20 lg:min-h-[760px] lg:items-center lg:pb-16">
      {/* Plain <picture> so phones download only the small file (images are unoptimized on this project). */}
      <picture className="absolute inset-0 -z-10">
        <source media="(max-width: 767px)" srcSet={heroSm.src} width={heroSm.width} height={heroSm.height} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.src}
          width={hero.width}
          height={hero.height}
          alt="Front entry of a brick home after exterior painting: white columns, trim and a black double door"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[60%_40%] lg:object-[50%_45%]"
        />
      </picture>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,28,43,0.55)_0%,rgba(14,28,43,0.35)_35%,rgba(14,28,43,0.92)_100%)] lg:bg-[linear-gradient(90deg,rgba(14,28,43,0.94)_0%,rgba(14,28,43,0.8)_38%,rgba(14,28,43,0.15)_75%)]"
      />

      <div className="mx-auto w-full max-w-site px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="reveal-up mb-5 inline-flex items-center gap-2 text-small font-semibold uppercase tracking-[0.16em] text-ember-400">
            <span aria-hidden className="h-px w-6 bg-current" />
            Irvine &amp; Orange County handyman
          </p>
          <h1 className="reveal-up reveal-delay-1 font-display text-display font-medium text-white text-balance">
            Honest prices. Meticulous work. No&nbsp;surprises.
          </h1>
          <p className="reveal-up reveal-delay-2 mt-6 max-w-xl text-lead text-navy-100 text-pretty">
            Repairs, painting, drywall, doors, cabinets and more — for homes, rentals and businesses across Orange
            County. Send a photo, get a free estimate.
          </p>
          <div className="reveal-up reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/#contact" size="lg" event="request_job_click" location="hero_a">
              Get a Free Estimate
            </Button>
            <Button href={SITE.smsHref} size="lg" variant="outlineDark" event="text_click" location="hero_a">
              <LuMessageSquareText aria-hidden className="h-5 w-5" /> Text Us a Photo
            </Button>
          </div>
          <div className="mt-10 border-t border-white/15 pt-6">
            <TrustRow tone="dark" rating={rating} />
          </div>
        </div>
      </div>
    </section>
  );
}
