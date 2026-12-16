import { FcGoogle } from "react-icons/fc";
import { SiYelp } from "react-icons/si";
import { LuQuote } from "react-icons/lu";
import type { GooglePlaceDetails, GoogleReview } from "@/lib/google-places";
import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import { SITE } from "@/lib/site";

function Stars({ value, className = "" }: { value: number; className?: string }) {
  const full = Math.round(value);
  return (
    <span className={`tracking-[0.12em] text-[#F5A524] ${className}`} aria-label={`${value} out of 5 stars`}>
      {"★".repeat(full)}
      <span className="text-navy-200">{"★".repeat(5 - full)}</span>
    </span>
  );
}

/** Review text is shown verbatim, exactly as published on Google, with a link to the source. */
export function ReviewCard({ r }: { r: GoogleReview }) {
  return (
    <figure className="flex h-full w-[85vw] max-w-sm shrink-0 snap-start flex-col rounded-card border border-navy-100 bg-white p-7 shadow-card sm:w-auto sm:max-w-none">
      <div className="flex items-center justify-between">
        <Stars value={r.rating} />
        <LuQuote aria-hidden className="h-6 w-6 text-ember-500" />
      </div>
      <blockquote className="mt-5 flex-1 text-body text-navy-900">
        <p className="line-clamp-[9] whitespace-pre-line">{r.text?.text}</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-navy-100 pt-5 text-small">
        <span>
          <span className="block font-semibold text-ink">{r.authorAttribution.displayName}</span>
          <span className="text-muted">{r.relativePublishTimeDescription} · Google</span>
        </span>
        <a
          href={r.authorAttribution.uri}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 font-semibold text-navy-700 underline decoration-navy-200 underline-offset-4 hover:decoration-ember-500"
        >
          Read on Google
        </a>
      </figcaption>
    </figure>
  );
}

export default function Reviews({ place }: { place: GooglePlaceDetails | null }) {
  const reviews = place?.reviews?.filter((r) => r.text?.text) ?? [];

  return (
    <section id="reviews" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Reviews"
            title="What clients say"
            intro={
              place ? (
                <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Stars value={place.rating} className="text-xl" />
                  <span>
                    <strong className="font-semibold text-ink">{place.rating.toFixed(1)}</strong> on Google from{" "}
                    {place.userRatingCount} reviews
                  </span>
                </span>
              ) : (
                "Read what our clients say on Google and Yelp."
              )
            }
          />
          <div className="flex flex-wrap gap-3">
            <a
              href={place?.googleMapsUri ?? "https://www.google.com/maps/search/Altek+Pro+LLC"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-btn border border-navy-200 bg-white px-4 text-[15px] font-semibold text-navy-800 hover:bg-navy-50"
            >
              <FcGoogle aria-hidden className="h-5 w-5" /> Google reviews
            </a>
            <a
              href={SITE.yelpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-btn border border-navy-200 bg-white px-4 text-[15px] font-semibold text-navy-800 hover:bg-navy-50"
            >
              <SiYelp aria-hidden className="h-5 w-5 text-[#D32323]" /> Yelp reviews
            </a>
          </div>
        </div>

        {reviews.length > 0 && (
          <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {reviews.slice(0, 6).map((r) => (
              <ReviewCard key={r.name} r={r} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
