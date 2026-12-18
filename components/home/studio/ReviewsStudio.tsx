import type { GooglePlaceDetails } from "@/lib/google-places";
import { SITE } from "@/lib/site";
import { Eyebrow, H2, Wrap } from "./ui";

/** Live Google reviews, shown verbatim with a link to each source. Nothing is written by us. */
export default function ReviewsStudio({ place }: { place: GooglePlaceDetails | null }) {
  const reviews = place?.reviews?.filter((r) => r.text?.text) ?? [];
  const mapsUrl = place?.googleMapsUri ?? "https://www.google.com/maps/search/Altek+Pro+LLC";

  return (
    <section id="reviews" className="bg-white py-20 sm:py-28">
      <Wrap>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow n="05">Reviews</Eyebrow>
            <H2>In our clients&apos; words.</H2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            {place && (
              <p className="font-studio text-[17px] text-ink">
                <span className="text-[#E8A317]" aria-hidden>
                  ★★★★★
                </span>{" "}
                <strong className="font-semibold">{place.rating.toFixed(1)}</strong>
                <span className="text-muted"> on Google · {place.userRatingCount} reviews</span>
              </p>
            )}
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] uppercase tracking-[0.14em]">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ember-500">
                All Google reviews ↗
              </a>
              <a href={SITE.yelpUrl} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ember-500">
                Yelp ↗
              </a>
            </p>
          </div>
        </div>

        {reviews.length > 0 && (
          <ul className="mt-12 grid md:grid-cols-2 md:gap-x-10 lg:mt-16 lg:grid-cols-3">
            {reviews.slice(0, 6).map((r) => (
              <li key={r.name} className="flex flex-col border-t border-ink/15 py-8">
                <span className="text-[#E8A317]" aria-label={`${r.rating} out of 5 stars`}>
                  {"★".repeat(Math.round(r.rating))}
                </span>
                <blockquote className="mt-4 flex-1 font-studio text-[18px] leading-[1.5] tracking-[-0.01em] text-ink">
                  <p className="line-clamp-[8] whitespace-pre-line">“{r.text?.text}”</p>
                </blockquote>
                <p className="mt-6 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span>
                    {r.authorAttribution.displayName} · {r.relativePublishTimeDescription}
                  </span>
                  <a href={r.authorAttribution.uri} target="_blank" rel="noopener noreferrer" className="shrink-0 text-ink hover:text-ember-700">
                    Google ↗
                  </a>
                </p>
              </li>
            ))}
          </ul>
        )}
      </Wrap>
    </section>
  );
}
