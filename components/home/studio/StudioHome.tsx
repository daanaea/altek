import { getGoogleReviews } from "@/lib/google-places";
import HeroStudio from "./HeroStudio";
import ServicesIndex from "./ServicesIndex";
import WorkProof from "./WorkProof";
import BalconyCase from "./BalconyCase";
import HowWeWork from "./HowWeWork";
import ReviewsStudio from "./ReviewsStudio";
import BusinessStudio from "./BusinessStudio";
import AreasStudio from "./AreasStudio";
import FaqStudio from "./FaqStudio";
import ContactStudio from "./ContactStudio";

/** Home page — "studio" direction approved by the owner 2026-12-17. Copy is DRAFT until the Stage 6 table. */
export default async function StudioHome() {
  const place = await getGoogleReviews();
  return (
    <main>
      <HeroStudio />
      <ServicesIndex />
      <WorkProof />
      <BalconyCase />
      <HowWeWork />
      <ReviewsStudio place={place} />
      <BusinessStudio />
      <AreasStudio />
      <FaqStudio />
      <ContactStudio />
    </main>
  );
}
