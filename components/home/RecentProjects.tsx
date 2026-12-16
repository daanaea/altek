import Image from "next/image";
import Link from "next/link";
import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import Button from "@/components/site/Button";
import { PROJECTS, type HomeProject } from "./home-data";

export function ProjectCard({ p, tall = false }: { p: HomeProject; tall?: boolean }) {
  return (
    <Link href={p.href} className="group relative block overflow-hidden rounded-card bg-sand-100">
      <div className={`relative ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
        <Image
          src={p.image}
          alt={p.alt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent p-5 pt-16">
        <p className="text-base font-semibold text-white">{p.type}</p>
      </div>
    </Link>
  );
}

export default function RecentProjects() {
  return (
    <section className="bg-sand-50 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Recent projects" title="Real jobs. Real photos." intro="Photos from our own jobs in Orange County homes and businesses." />
          <Button href="/gallery" variant="ghost">
            View full gallery
          </Button>
        </div>
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.type} p={p} tall={i % 3 === 0} />
          ))}
        </div>
      </Container>
    </section>
  );
}
