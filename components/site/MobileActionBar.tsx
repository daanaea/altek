import { LuMessageSquareText, LuPhone } from "react-icons/lu";
import { SITE } from "@/lib/site";
import TrackedLink from "./TrackedLink";

/** Sticky bottom bar on phones and tablets: Call · Text · Estimate. */
export default function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-100 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-bar backdrop-blur lg:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <div className="mx-auto grid max-w-xl grid-cols-[1fr_1fr_1.4fr] gap-2">
        <TrackedLink
          href={SITE.phoneHref}
          event="call_click"
          location="mobile_bar"
          className="flex h-12 items-center justify-center gap-1.5 rounded-btn bg-navy-700 text-[15px] font-semibold text-white"
        >
          <LuPhone aria-hidden className="h-[18px] w-[18px]" /> Call
        </TrackedLink>
        <TrackedLink
          href={SITE.smsHref}
          event="text_click"
          location="mobile_bar"
          className="flex h-12 items-center justify-center gap-1.5 rounded-btn border border-navy-200 bg-white text-[15px] font-semibold text-navy-800"
        >
          <LuMessageSquareText aria-hidden className="h-[18px] w-[18px]" /> Text
        </TrackedLink>
        <TrackedLink
          href="/#contact"
          event="request_job_click"
          location="mobile_bar"
          className="flex h-12 items-center justify-center rounded-btn bg-ember-500 text-[15px] font-semibold text-navy-950"
        >
          Free Estimate
        </TrackedLink>
      </div>
    </div>
  );
}
