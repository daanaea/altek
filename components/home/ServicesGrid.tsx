import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import { SERVICES, type HomeService } from "./home-data";

export function ServiceCard({ s }: { s: HomeService }) {
  return (
    <Link
      href={s.href}
      className="group flex flex-col overflow-hidden rounded-card border border-navy-100 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        <Image
          src={s.image}
          alt={s.alt}
          fill
          placeholder="blur"
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 items-start justify-between gap-4 p-4 sm:p-5">
        <div>
          <h3 className="text-[15px] font-semibold leading-snug text-ink sm:text-h3">{s.title}</h3>
          <p className="mt-1.5 hidden text-small text-muted sm:block">{s.blurb}</p>
        </div>
        <span className="mt-1 hidden h-9 w-9 sm:inline-flex shrink-0 items-center justify-center rounded-full border border-navy-100 text-navy-700 transition group-hover:border-ember-500 group-hover:bg-ember-500 group-hover:text-navy-950">
          <LuArrowUpRight aria-hidden className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export default function ServicesGrid() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Services"
            title="One call for the whole to-do list"
            intro="From a single drywall patch to a full exterior refresh — inside and outside the home."
          />
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </div>
      </Container>
    </section>
  );
}
