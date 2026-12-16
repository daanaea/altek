import Link from "next/link";
import { getGoogleReviews } from "@/lib/google-places";
import HeroA from "./HeroA";
import HeroB from "./HeroB";
import ServicesGrid from "./ServicesGrid";
import Transformation from "./Transformation";
import WhyUs from "./WhyUs";
import Process from "./Process";
import RecentProjects from "./RecentProjects";
import Reviews from "./Reviews";
import PropertyManagers from "./PropertyManagers";
import ServiceAreas from "./ServiceAreas";
import Faq from "./Faq";
import FinalCta from "./FinalCta";

// Shown on Vercel Preview / local builds only — never on production.
const SHOW_SWITCH = process.env.VERCEL_ENV !== "production";

export default async function HomePage({ hero }: { hero: "a" | "b" }) {
  const place = await getGoogleReviews();
  const rating = place ? { value: place.rating, count: place.userRatingCount, url: place.googleMapsUri } : null;

  return (
    <main>
      {SHOW_SWITCH && (
        <nav
          aria-label="Preview: choose hero"
          className="fixed bottom-24 left-1/2 z-[60] flex -translate-x-1/2 gap-1 rounded-full bg-ink/90 p-1 text-small font-semibold text-white shadow-lift backdrop-blur lg:bottom-6"
        >
          <Link href="/" className={`rounded-full px-4 py-2 ${hero === "a" ? "bg-ember-500 text-navy-950" : ""}`}>
            Hero A
          </Link>
          <Link href="/preview/hero-b" className={`rounded-full px-4 py-2 ${hero === "b" ? "bg-ember-500 text-navy-950" : ""}`}>
            Hero B
          </Link>
        </nav>
      )}
      {hero === "a" ? <HeroA rating={rating} /> : <HeroB rating={rating} />}
      <ServicesGrid />
      <Transformation />
      <WhyUs />
      <Process />
      <RecentProjects />
      <Reviews place={place} />
      <PropertyManagers />
      <ServiceAreas />
      <Faq />
      <FinalCta />
    </main>
  );
}
