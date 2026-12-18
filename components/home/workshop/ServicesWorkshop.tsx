import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "../home-data";

/** SKETCH — services as a numbered "job board" with real work photos. */
export default function ServicesWorkshop() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-work text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold uppercase leading-[0.95] text-navy-950 [font-variation-settings:'wdth'_75]">
            One call. <span className="text-ember-600">Most fixes.</span>
          </h2>
          <p className="max-w-md text-body text-muted">Pick a service to see real jobs we&apos;ve done — no stock photos.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SERVICES.slice(0, 8).map((s, i) => (
            <li key={s.title}>
              <Link href={s.href} className="group block overflow-hidden rounded-md border border-navy-100 bg-sand-50 transition hover:border-ember-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.image} alt={s.alt} fill placeholder="blur" sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute left-0 top-0 bg-ember-500 px-2 py-1 font-work text-[12px] font-extrabold text-navy-950">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="px-3 py-3 sm:px-4">
                  <h3 className="font-work text-[15px] font-extrabold uppercase leading-tight tracking-[0.02em] text-navy-950 sm:text-[17px]">
                    {s.title}
                  </h3>
                  <p className="mt-1 hidden text-small text-muted sm:block">{s.blurb}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
