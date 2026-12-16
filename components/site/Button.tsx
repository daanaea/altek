import type { ReactNode } from "react";
import TrackedLink from "./TrackedLink";

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "outlineDark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-btn font-semibold transition duration-200 focus-visible:outline-offset-4 active:translate-y-px";

const variants: Record<Variant, string> = {
  // orange fill + deep navy text: 5.4:1 contrast (white on brand orange would fail AA)
  primary: "bg-ember-500 text-navy-950 shadow-[0_8px_20px_-8px_rgba(247,100,26,0.6)] hover:bg-ember-400",
  secondary: "bg-navy-700 text-white hover:bg-navy-800",
  ghost: "border border-navy-200 bg-white text-navy-800 hover:border-navy-300 hover:bg-navy-50",
  onDark: "bg-white text-navy-900 hover:bg-sand-100",
  outlineDark: "border border-white/40 bg-white/5 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  event?: "call_click" | "text_click" | "request_job_click" | "email_click";
  location?: string;
  ariaLabel?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  event,
  location,
  ariaLabel,
}: Props) {
  return (
    <TrackedLink
      href={href}
      event={event}
      location={location}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </TrackedLink>
  );
}
