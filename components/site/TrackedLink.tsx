"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import type { ComponentProps } from "react";

type Props = ComponentProps<"a"> & {
  href: string;
  event?: "call_click" | "text_click" | "request_job_click" | "email_click";
  location?: string;
};

/**
 * Link that sends a Vercel Analytics event on click.
 * Google Ads call conversions keep firing from PhoneClickTracking
 * (it listens to every tel: link on the page) — nothing to add here.
 */
export default function TrackedLink({ href, event, location = "unknown", onClick, children, ...rest }: Props) {
  const handle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (event) track(event, { location });
    onClick?.(e);
  };

  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} onClick={handle} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
