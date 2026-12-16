import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className = "",
}: Props) {
  const dark = tone === "dark";
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-4 inline-flex items-center gap-2 text-small font-semibold uppercase tracking-[0.14em] ${
            dark ? "text-ember-400" : "text-ember-700"
          }`}
        >
          <span aria-hidden className="h-px w-6 bg-current" />
          {eyebrow}
        </p>
      )}
      <Tag
        className={`font-display text-h2 font-medium text-balance ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={`mt-5 text-lead text-pretty ${dark ? "text-navy-100" : "text-muted"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
