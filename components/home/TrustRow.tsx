import { LuBadgeCheck, LuClock, LuShieldCheck, LuStar } from "react-icons/lu";
import { SITE } from "@/lib/site";

type Props = {
  tone?: "light" | "dark";
  rating?: { value: number; count: number; url: string } | null;
};

/** Honest, sourced trust facts. Google rating is live from the Places API. */
export default function TrustRow({ tone = "light", rating }: Props) {
  const dark = tone === "dark";
  const item = `flex items-center gap-2.5 text-small ${dark ? "text-white/90" : "text-navy-800"}`;
  const icon = `h-5 w-5 shrink-0 ${dark ? "text-ember-400" : "text-ember-600"}`;

  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Why homeowners call us">
      {rating && (
        <li className={item}>
          <LuStar aria-hidden className={icon} />
          <a href={rating.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            <strong className="font-semibold">{rating.value.toFixed(1)}</strong> on Google · {rating.count} reviews
          </a>
        </li>
      )}
      <li className={item}>
        <LuBadgeCheck aria-hidden className={icon} /> Free estimates
      </li>
      <li className={item}>
        <LuShieldCheck aria-hidden className={icon} /> {SITE.insuranceShort}
      </li>
      <li className={item}>
        <LuClock aria-hidden className={icon} /> {SITE.hours}
      </li>
    </ul>
  );
}
