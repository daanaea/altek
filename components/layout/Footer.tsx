import Link from "next/link";
import { SITE, PRIMARY_CITIES } from "@/lib/site";
import TrackedLink from "@/components/site/TrackedLink";

const SERVICE_LINKS = [
  { label: "Drywall Repair", href: "/gallery/drywall-repair-patchwork" },
  { label: "Interior Painting", href: "/gallery/interior-painting" },
  { label: "Exterior Painting", href: "/gallery/exterior-painting" },
  { label: "Wood Rot Repair", href: "/gallery/exterior-wood-repair-restoration" },
  { label: "Doors", href: "/gallery/door-repair-installation" },
  { label: "Cabinet Refinishing", href: "/gallery/kitchen-updates-cabinet-refinishing" },
  { label: "Bathroom Repairs", href: "/gallery/bathroom-repairs-caulking" },
  { label: "TV Mounting", href: "/gallery/tv-mounting-wall-installations" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 pb-28 pt-16 text-navy-100 lg:pb-12">
      <div className="mx-auto w-full max-w-site px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/altek_pro_logo.svg"
              alt="Altek Pro"
              width={715}
              height={196}
              loading="lazy"
              className="h-11 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-xs text-small text-navy-200">
              Handyman services for homes, rentals and businesses in {SITE.region}.
            </p>
            <dl className="mt-6 space-y-2 text-small">
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <TrackedLink
                    href={SITE.phoneHref}
                    event="call_click"
                    location="footer"
                    className="text-lg font-semibold text-white hover:text-ember-400"
                  >
                    {SITE.phoneDisplay}
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <TrackedLink
                    href={`mailto:${SITE.email}`}
                    event="email_click"
                    location="footer"
                    className="hover:text-white"
                  >
                    {SITE.email}
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Hours</dt>
                <dd>{SITE.hours}</dd>
              </div>
            </dl>
          </div>

          <nav aria-label="Services">
            <p className="text-small font-semibold uppercase tracking-[0.14em] text-white">Services</p>
            <ul className="mt-4 space-y-2.5 text-small">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="hover:text-white">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-small font-semibold uppercase tracking-[0.14em] text-white">Service areas</p>
            <ul className="mt-4 space-y-2.5 text-small">
              {PRIMARY_CITIES.slice(0, 8).map((c) => (
                <li key={c}>{c}</li>
              ))}
              <li>
                <Link href="/#areas" className="text-ember-400 hover:text-ember-300">
                  All of Orange County →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-small font-semibold uppercase tracking-[0.14em] text-white">Company</p>
            <ul className="mt-4 space-y-2.5 text-small">
              <li><Link href="/gallery" className="hover:text-white">Our Work</Link></li>
              <li><Link href="/#process" className="hover:text-white">How It Works</Link></li>
              <li><Link href="/#faq" className="hover:text-white">FAQ</Link></li>
              <li><Link href="/#contact" className="hover:text-white">Get a Free Estimate</Link></li>
            </ul>
            <p className="mt-6 text-small text-navy-200">{SITE.insurance}.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-small text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.legalName}. {SITE.region}.
          </p>
          {/* Privacy page is planned (stage 8) — link added when the page exists. */}
        </div>
      </div>
    </footer>
  );
}
