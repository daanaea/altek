import Image from "next/image";
import { LuMessageSquareText, LuPhone } from "react-icons/lu";
import heroSm from "@/assets/home/hero-exterior-portico-sm.webp";
import kitchen from "@/assets/home/cabinet-refinishing.webp";
import deck from "@/assets/work/balcony-rebuild-mission-viejo-after.webp";
import Button from "@/components/site/Button";
import TrackedLink from "@/components/site/TrackedLink";
import { SITE } from "@/lib/site";
import TrustRow from "./TrustRow";
import type { Rating } from "./types";

/** Variant B — editorial split: headline on warm sand, mosaic of three real jobs. */
export default function HeroB({ rating }: { rating: Rating }) {
  return (
    <section className="relative overflow-hidden bg-sand-50 pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="mx-auto grid w-full max-w-site items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-10">
        <div>
          <p className="reveal-up mb-5 inline-flex items-center gap-2 text-small font-semibold uppercase tracking-[0.16em] text-ember-700">
            <span aria-hidden className="h-px w-6 bg-current" />
            Irvine &amp; Orange County handyman
          </p>
          <h1 className="reveal-up reveal-delay-1 font-display text-display font-medium text-ink text-balance">
            Honest prices. Meticulous work. <span className="italic text-navy-700">No&nbsp;surprises.</span>
          </h1>
          <p className="reveal-up reveal-delay-2 mt-6 max-w-xl text-lead text-muted text-pretty">
            Repairs, painting, drywall, doors, cabinets and more — for homes, rentals and businesses across Orange
            County. Send a photo, get a free estimate.
          </p>
          <div className="reveal-up reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/#contact" size="lg" event="request_job_click" location="hero_b">
              Get a Free Estimate
            </Button>
            <Button href={SITE.smsHref} size="lg" variant="ghost" event="text_click" location="hero_b">
              <LuMessageSquareText aria-hidden className="h-5 w-5" /> Text Us a Photo
            </Button>
          </div>
          <p className="mt-5 text-small text-muted">
            Prefer to talk?{" "}
            <TrackedLink
              href={SITE.phoneHref}
              event="call_click"
              location="hero_b"
              className="inline-flex items-center gap-1 font-semibold text-navy-800 underline decoration-ember-500 decoration-2 underline-offset-4"
            >
              <LuPhone aria-hidden className="h-4 w-4" /> {SITE.phoneDisplay}
            </TrackedLink>
          </p>
          <div className="mt-10 border-t border-sand-200 pt-6">
            <TrustRow rating={rating} />
          </div>
        </div>

        <div className="relative grid h-[460px] grid-cols-5 grid-rows-6 gap-3 sm:h-[560px] lg:h-[620px]">
          <div className="relative col-span-3 row-span-6 overflow-hidden rounded-card shadow-lift">
            <Image
              src={heroSm}
              alt="Front entry of a brick home after exterior painting: white columns and trim"
              fill
              priority
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 1024px) 30vw, 60vw"
              className="object-cover object-[78%_50%]"
            />
          </div>
          <div className="relative col-span-2 row-span-3 overflow-hidden rounded-card shadow-card">
            <Image src={kitchen} alt="Kitchen cabinets refinished in white" fill placeholder="blur" sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover" />
          </div>
          <div className="relative col-span-2 row-span-3 overflow-hidden rounded-card shadow-card">
            <Image src={deck} alt="Rebuilt second-floor balcony with new white railing" fill placeholder="blur" sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover" />
          </div>
          <p className="absolute -bottom-4 left-4 rounded-full bg-white px-4 py-2 text-small font-medium text-navy-800 shadow-card">
            Real Altek Pro jobs — no stock photos
          </p>
        </div>
      </div>
    </section>
  );
}
