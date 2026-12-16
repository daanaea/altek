import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import Button from "@/components/site/Button";
import before from "@/assets/home/ba-cabinets-before.webp";
import after from "@/assets/home/ba-cabinets-after.webp";
import BeforeAfter from "./BeforeAfter";

export default function Transformation() {
  return (
    <section className="bg-sand-50 py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Before & after"
            title="Same kitchen. New cabinets look."
            intro="Oak cabinets refinished in clean white — no replacement, no tear-out. Drag the handle to compare."
          />
          <div className="mt-8">
            <Button href="/gallery/kitchen-updates-cabinet-refinishing" variant="ghost">
              See more kitchen projects
            </Button>
          </div>
        </div>
        <BeforeAfter
          before={before}
          after={after}
          beforeAlt="Before: oak kitchen cabinets with dark granite backsplash"
          afterAlt="After: the same cabinets refinished in white"
          className="mx-auto aspect-[4/5] w-full max-w-[520px]"
        />
      </Container>
    </section>
  );
}
