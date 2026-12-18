"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { LuMenu, LuPhone, LuX } from "react-icons/lu";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/#services", label: "Services" },
  { href: "/gallery", label: "Our Work" },
  { href: "/#process", label: "How It Works" },
  { href: "/#areas", label: "Service Areas" },
  { href: "/#faq", label: "FAQ" },
];

/**
 * Pages whose first screen is a full-bleed dark photo: the header starts
 * transparent there and turns solid on scroll. Everywhere else it is solid.
 */
const DARK_HERO_PATHS = new Set(["/", "/preview/studio"]);

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const transparent = DARK_HERO_PATHS.has(pathname) && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        transparent
          ? "bg-transparent"
          : "border-b border-navy-100 bg-white/95 shadow-[0_1px_0_rgba(15,26,38,0.03)] backdrop-blur"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-white focus:px-4 focus:py-2 focus:text-navy-900"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-20 w-full max-w-site items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Altek Pro — home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/altek_pro_logo.svg"
            alt="Altek Pro"
            width={715}
            height={196}
            className={`h-11 w-auto transition sm:h-12 ${transparent ? "brightness-0 invert" : ""}`}
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-[15px] font-medium transition ${
                transparent ? "text-white/90 hover:text-white" : "text-navy-800 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={SITE.phoneHref}
            onClick={() => track("call_click", { location: "header" })}
            className={`hidden items-center gap-2 rounded-btn px-3 py-2 text-[15px] font-semibold tabular-nums transition md:inline-flex ${
              transparent ? "text-white hover:bg-white/10" : "text-navy-800 hover:bg-navy-50"
            }`}
          >
            <LuPhone aria-hidden className="h-4 w-4" />
            {SITE.phoneDisplay}
          </a>

          <Link
            href="/#contact"
            onClick={() => track("request_job_click", { location: "header" })}
            className="hidden h-11 items-center rounded-btn bg-ember-500 px-5 text-[15px] font-semibold text-navy-950 transition hover:bg-ember-400 sm:inline-flex"
          >
            Get a Free Estimate
          </Link>

          <a
            href={SITE.phoneHref}
            onClick={() => track("call_click", { location: "header_mobile" })}
            aria-label={`Call ${SITE.phoneDisplay}`}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-btn md:hidden ${
              transparent ? "bg-white/10 text-white" : "bg-navy-50 text-navy-800"
            }`}
          >
            <LuPhone aria-hidden className="h-5 w-5" />
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-btn xl:hidden ${
              transparent ? "bg-white/10 text-white" : "bg-navy-50 text-navy-800"
            }`}
          >
            {open ? <LuX aria-hidden className="h-5 w-5" /> : <LuMenu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto border-t border-navy-100 bg-white xl:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-site flex-col px-5 py-6 sm:px-8">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-navy-100 py-4 font-display text-2xl text-ink"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-8 grid gap-3">
              <Link
                href="/#contact"
                onClick={() => {
                  track("request_job_click", { location: "mobile_menu" });
                  setOpen(false);
                }}
                className="inline-flex h-14 items-center justify-center rounded-btn bg-ember-500 text-base font-semibold text-navy-950"
              >
                Get a Free Estimate
              </Link>
              <a
                href={SITE.phoneHref}
                onClick={() => track("call_click", { location: "mobile_menu" })}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-btn border border-navy-200 text-base font-semibold text-navy-800"
              >
                <LuPhone aria-hidden className="h-5 w-5" /> {SITE.phoneDisplay}
              </a>
              <p className="pt-2 text-center text-small text-muted">{SITE.hours}</p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
