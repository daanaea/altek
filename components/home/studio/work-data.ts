// DRAFT copy (Stage 6 table). Cities confirmed by owner 2026-12-17. Titles describe only what the photos show.
import type { StaticImageData } from "next/image";
import a0 from "@/assets/work/kitchen-cabinet-painting-irvine-before.webp";
import a1 from "@/assets/work/kitchen-cabinet-painting-irvine-after.webp";
import b0 from "@/assets/work/kitchen-ceiling-repair-dana-point-before.webp";
import b1 from "@/assets/work/kitchen-ceiling-repair-dana-point-after.webp";
import c0 from "@/assets/work/hallway-ceiling-repair-lake-forest-before.webp";
import c1 from "@/assets/work/hallway-ceiling-repair-lake-forest-after.webp";
import d0 from "@/assets/work/bathtub-refinishing-irvine-before.webp";
import d1 from "@/assets/work/bathtub-refinishing-irvine-after.webp";
import e0 from "@/assets/work/bathroom-wall-repair-irvine-before.webp";
import e1 from "@/assets/work/bathroom-wall-repair-irvine-after.webp";
import f0 from "@/assets/work/balcony-rebuild-mission-viejo-before.webp";
import f1 from "@/assets/work/balcony-rebuild-mission-viejo-after.webp";
import g0 from "@/assets/work/balcony-post-repair-mission-viejo-before.webp";
import g1 from "@/assets/work/balcony-post-repair-mission-viejo-after.webp";
import h0 from "@/assets/work/balcony-joist-repair-mission-viejo-before.webp";
import h1 from "@/assets/work/balcony-joist-repair-mission-viejo-after.webp";
import i0 from "@/assets/work/front-door-replacement-laguna-beach-before.webp";
import i1 from "@/assets/work/front-door-replacement-laguna-beach-after.webp";
import j0 from "@/assets/work/side-gate-replacement-newport-beach-before.webp";
import j1 from "@/assets/work/side-gate-replacement-newport-beach-after.webp";
import k0 from "@/assets/work/exterior-stair-repair-los-angeles-before.webp";
import k1 from "@/assets/work/exterior-stair-repair-los-angeles-after.webp";
import l0 from "@/assets/work/exterior-door-replacement-coto-de-caza-before.webp";
import l1 from "@/assets/work/exterior-door-replacement-coto-de-caza-after.webp";
import m0 from "@/assets/work/commercial-fence-repair-laguna-beach-before.webp";
import m1 from "@/assets/work/commercial-fence-repair-laguna-beach-after.webp";
import n0 from "@/assets/work/restaurant-pendant-painting-newport-beach-before.webp";
import n1 from "@/assets/work/restaurant-pendant-painting-newport-beach-after.webp";

export type WorkPair = {
  id: string;
  title: string;
  city: string;
  note: string;
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
};

/** Same spot, shot by us before and after. Pair A is aligned frame-to-frame → drag slider. */
export const FEATURED: WorkPair = {
  id: "kitchen-irvine",
  title: "Kitchen cabinets painted",
  city: "Irvine",
  note: "Honey-oak cabinets painted white and the open shelves closed with doors. Same counters, same layout — a different kitchen.",
  before: a0,
  after: a1,
  beforeAlt: "Kitchen in Irvine before: honey-oak cabinets, open shelves without doors",
  afterAlt: "Same kitchen in Irvine after: cabinets painted white, all doors in place",
};

export const PAIRS: WorkPair[] = [
  { id: "door-laguna", title: "Entry door", city: "Laguna Beach", note: "Sun-worn entry door, now in a deep dark finish.", before: i0, after: i1, beforeAlt: "Weathered wood front door of a shingle cottage in Laguna Beach", afterAlt: "Same cottage with a dark finished front door" },
  { id: "ceiling-dana", title: "Kitchen ceiling", city: "Dana Point", note: "Open ceiling closed up and painted.", before: b0, after: b1, beforeAlt: "Kitchen ceiling opened up with insulation showing, Dana Point", afterAlt: "Same kitchen ceiling repaired and painted" },
  { id: "gate-newport", title: "Side gate", city: "Newport Beach", note: "Broken gate removed, new arched gate hung and painted.", before: j0, after: j1, beforeAlt: "Broken side gate leaning in a side yard, Newport Beach", afterAlt: "New white arched side gate installed" },
  { id: "tub-irvine", title: "Bathtub", city: "Irvine", note: "Tub and surround brought back to clean, bright white.", before: d0, after: d1, beforeAlt: "Dull bathtub in an Irvine bathroom", afterAlt: "Same bathtub refinished glossy white" },
  { id: "door-coto", title: "Exterior door", city: "Coto de Caza", note: "Old door with a pet flap replaced with a new six-panel door.", before: l0, after: l1, beforeAlt: "Old exterior door with a pet flap, Coto de Caza", afterAlt: "New white six-panel exterior door" },
  { id: "wall-irvine", title: "Bathroom wall", city: "Irvine", note: "Peeling paint scraped, patched, smoothed and repainted.", before: e0, after: e1, beforeAlt: "Bathroom wall with peeling paint and patches, Irvine", afterAlt: "Same bathroom wall smooth and freshly painted" },
  { id: "hall-lakeforest", title: "Hallway ceiling", city: "Lake Forest", note: "Ceiling opening repaired and the hallway repainted.", before: c0, after: c1, beforeAlt: "Hallway with an open ceiling and exposed insulation, Lake Forest", afterAlt: "Hallway after ceiling repair and paint" },
  { id: "stairs-la", title: "Exterior stairs", city: "Los Angeles", note: "Rotted treads rebuilt, the whole run repainted.", before: k0, after: k1, beforeAlt: "Exterior wood stairs with a rotted tread", afterAlt: "Exterior stairs rebuilt and painted dark brown" },
];

export const BALCONY = {
  city: "Mission Viejo",
  title: "One balcony, start to finish",
  intro: "Rotted post, rotted joists, a tired railing. We rebuilt the structure, then painted everything to match the house.",
  steps: [
    { label: "Post", before: g0, after: g1, beforeAlt: "Balcony post rotted at the base", afterAlt: "New balcony post on a steel base, painted white" },
    { label: "Joists", before: h0, after: h1, beforeAlt: "Underside of the balcony with rotted joists", afterAlt: "Underside rebuilt and painted white" },
    { label: "Balcony", before: f0, after: f1, beforeAlt: "Balcony before the rebuild", afterAlt: "Rebuilt balcony with new white railing" },
  ],
};

export const BUSINESS = [
  { title: "Restaurant pendants", city: "Newport Beach", note: "Pendant lights repainted in a new color for the dining room.", before: n0, after: n1, beforeAlt: "Restaurant dining room with white pendant lights", afterAlt: "Same restaurant with pendants repainted red" },
  { title: "Fence screen", city: "Laguna Beach", note: "Collapsed fence section rebuilt and re-screened.", before: m0, after: m1, beforeAlt: "Collapsed screened fence at a commercial building", afterAlt: "Rebuilt screened fence at the same building" },
];
