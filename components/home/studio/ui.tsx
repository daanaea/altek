import type { ReactNode } from "react";

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-site px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, dark = false, n }: { children: ReactNode; dark?: boolean; n?: string }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] ${dark ? "text-sand-300/70" : "text-muted"}`}>
      {n && <span className={dark ? "text-ember-400" : "text-ember-700"}>{n}</span>}
      {children}
    </p>
  );
}

export function H2({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <h2
      className={`mt-4 font-studio text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1] tracking-[-0.04em] text-balance ${dark ? "text-sand-50" : "text-ink"} ${className}`}
    >
      {children}
    </h2>
  );
}

export function Tag({ children, tone }: { children: ReactNode; tone: "before" | "after" }) {
  return (
    <span
      className={`pointer-events-none absolute left-2 top-2 rounded-[3px] px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] sm:left-3 sm:top-3 sm:text-[11px] ${
        tone === "before" ? "bg-ink/80 text-sand-50" : "bg-ember-500 text-ink"
      }`}
    >
      {children}
    </span>
  );
}
