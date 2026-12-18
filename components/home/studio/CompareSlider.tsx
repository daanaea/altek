"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useState } from "react";
import { Tag } from "./ui";

type Props = {
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
  className?: string;
};

/** Drag / click / keyboard (native range input). Only for pairs aligned frame-to-frame. */
export default function CompareSlider({ before, after, beforeAlt, afterAlt, className = "" }: Props) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <div className={`relative select-none overflow-hidden rounded-[4px] bg-sand-100 ${className}`}>
      <Image src={after} alt={afterAlt} fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeAlt} fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>

      <Tag tone="before">Before</Tag>
      <span className="pointer-events-none absolute right-2 top-2 rounded-[3px] bg-ember-500 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink sm:right-3 sm:top-3 sm:text-[11px]">
        After
      </span>

      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lift">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        Drag to compare before and after
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
