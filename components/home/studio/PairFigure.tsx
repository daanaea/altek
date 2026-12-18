import Image, { type StaticImageData } from "next/image";
import { Tag } from "./ui";

type Props = {
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
  aspect?: string;
  sizes?: string;
};

/** Before and after side by side — for pairs shot from different spots (no fake slider). */
export default function PairFigure({ before, after, beforeAlt, afterAlt, aspect = "aspect-[3/4]", sizes = "(min-width: 1024px) 22vw, 50vw" }: Props) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {[
        { img: before, alt: beforeAlt, tone: "before" as const },
        { img: after, alt: afterAlt, tone: "after" as const },
      ].map((s) => (
        <div key={s.tone} className={`relative ${aspect} overflow-hidden rounded-[4px] bg-sand-100`}>
          <Image src={s.img} alt={s.alt} fill placeholder="blur" sizes={sizes} className="object-cover" />
          <Tag tone={s.tone}>{s.tone === "before" ? "Before" : "After"}</Tag>
        </div>
      ))}
    </div>
  );
}
