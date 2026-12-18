import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import { SERVICES } from "../home-data";

/** services as an editorial index; photo appears on hover (desktop), small thumb on phones. */
export default function ServicesIndex() {
  return (
    <section className="bg-sand-50 py-20 sm:py-28">
      <div className="mx-auto grid max-w-site gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] text-muted"><span className="text-ember-700">01</span>Services</p>
          <h2 className="mt-4 font-studio text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1] tracking-[-0.04em] text-ink">
            One call for the whole list.
          </h2>
          <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-muted">
            Every service links to real jobs we&apos;ve done. No stock photos.
          </p>
        </div>

        <ol className="border-t border-ink/15 lg:col-span-8">
          {SERVICES.map((s, i) => (
            <li key={s.title} className="border-b border-ink/15">
              <Link href={s.href} className="group relative flex items-center gap-4 py-4 sm:gap-6 sm:py-5">
                <span className="w-8 shrink-0 font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-[3px] sm:hidden">
                  <Image src={s.image} alt="" fill placeholder="blur" sizes="64px" className="object-cover" />
                </span>
                <span className="flex-1 font-studio text-[20px] font-medium tracking-[-0.02em] text-ink transition group-hover:translate-x-1 sm:text-[28px]">
                  {s.title}
                </span>
                <span className="hidden max-w-[16rem] text-[14px] text-muted xl:block">{s.blurb}</span>
                <LuArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-ink/40 transition group-hover:text-ember-600" />
                <span className="pointer-events-none absolute right-16 top-1/2 z-10 hidden h-40 w-56 -translate-y-1/2 rotate-2 overflow-hidden rounded-[4px] opacity-0 shadow-lift transition duration-300 group-hover:rotate-0 group-hover:opacity-100 lg:block">
                  <Image src={s.image} alt="" fill sizes="224px" className="object-cover" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
