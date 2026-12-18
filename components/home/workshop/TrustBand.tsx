import { LuBadgeCheck, LuCalendarCheck, LuClock, LuShieldCheck } from "react-icons/lu";
import { SITE } from "@/lib/site";

/** SKETCH — confirmed facts only, as a solid band under the hero. */
export default function TrustBand() {
  const items = [
    { icon: LuBadgeCheck, label: "Free estimates" },
    { icon: LuShieldCheck, label: SITE.insuranceShort },
    { icon: LuCalendarCheck, label: "We confirm every visit" },
    { icon: LuClock, label: SITE.hours },
  ];
  return (
    <div className="bg-navy-950 text-white">
      <ul className="mx-auto grid max-w-site grid-cols-2 gap-x-6 gap-y-4 px-5 py-6 sm:px-8 lg:grid-cols-4 lg:px-10">
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3 font-work text-[14px] font-bold uppercase tracking-[0.06em] sm:text-[15px]">
            <Icon aria-hidden className="h-6 w-6 shrink-0 text-ember-500" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
