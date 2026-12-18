// DRAFT copy for Stage 4 preview. Final texts go to the owner as a table in Stage 6.
import type { StaticImageData } from "next/image";
import drywall from "@/assets/home/drywall-repair.webp";
import interior from "@/assets/home/interior-painting.webp";
import exterior from "@/assets/home/exterior-painting.webp";
import wood from "@/assets/home/wood-rot-repair.webp";
import doors from "@/assets/home/door-installation.webp";
import cabinets from "@/assets/home/cabinet-refinishing.webp";
import bathroom from "@/assets/home/bathroom-repairs.webp";
import tv from "@/assets/home/tv-mounting.webp";
import furniture from "@/assets/home/furniture-assembly.webp";
import roof from "@/assets/home/roof-skylight.webp";
import outdoor from "@/assets/home/outdoor-projects.webp";
import handyman from "@/assets/home/handyman-repairs.webp";
import pInterior from "@/assets/home/project-interior.webp";
import pGazebo from "@/assets/home/project-gazebo.webp";
import pExtDoor from "@/assets/home/project-exterior-door.webp";
import pDeck from "@/assets/work/balcony-rebuild-mission-viejo-after.webp";
import pShutters from "@/assets/home/project-shutters.webp";
import pDeckPaint from "@/assets/home/project-deck-paint.webp";

export type HomeService = {
  title: string;
  blurb: string;
  href: string; // gallery category for now; /services/<slug> pages come later
  image: StaticImageData;
  alt: string;
};

export const SERVICES: HomeService[] = [
  { title: "Drywall Repair", blurb: "Holes, cracks, water damage and patchwork.", href: "/gallery/drywall-repair-patchwork", image: drywall, alt: "New drywall taped and mudded along a staircase wall" },
  { title: "Interior Painting", blurb: "Walls, ceilings, trim and doors — homes and offices.", href: "/gallery/interior-painting", image: interior, alt: "Freshly painted bedroom with white trim and carpet" },
  { title: "Exterior Painting", blurb: "Trim, columns, doors, shutters and railings.", href: "/gallery/exterior-painting", image: exterior, alt: "Two-story brick home with freshly painted white columns and trim" },
  { title: "Wood Rot & Exterior Carpentry", blurb: "Rotted posts, trim and frames rebuilt and painted.", href: "/gallery/exterior-wood-repair-restoration", image: wood, alt: "Repaired and painted exterior wood post base" },
  { title: "Doors", blurb: "Interior and exterior doors installed, adjusted, repaired.", href: "/gallery/door-repair-installation", image: doors, alt: "Two new white interior doors with black hardware in a hallway" },
  { title: "Kitchen & Cabinet Refinishing", blurb: "Cabinet painting and kitchen updates.", href: "/gallery/kitchen-updates-cabinet-refinishing", image: cabinets, alt: "Kitchen with cabinets refinished in white and dark granite counters" },
  { title: "Bathroom Repairs", blurb: "Caulking, fixtures, toilets, vanities and small updates.", href: "/gallery/bathroom-repairs-caulking", image: bathroom, alt: "Clean bathtub with fresh caulking and tile surround" },
  { title: "TV Mounting & Wall Installs", blurb: "TVs, shelves, mirrors and art — level and secure.", href: "/gallery/tv-mounting-wall-installations", image: tv, alt: "Large TV mounted flat on a gray wall" },
  { title: "Furniture Assembly", blurb: "Desks, beds, shelving, gym and outdoor sets.", href: "/gallery/furniture-assembly-installation", image: furniture, alt: "Assembled desk with chairs and a cube shelving unit" },
  { title: "Roof & Skylights", blurb: "Skylight installation and roof repairs.", href: "/gallery/roof-repair-skylight-installation", image: roof, alt: "New skylight installed in a shingle roof" },
  { title: "Fences, Decks & Outdoor", blurb: "Gates, fences, pergolas, gazebos and decks.", href: "/gallery/outdoor-projects", image: outdoor, alt: "New cedar pergola in a backyard" },
  { title: "General Repairs", blurb: "Faucets, fixtures, vents — the whole to-do list.", href: "/gallery/general-handyman-repairs", image: handyman, alt: "New kitchen faucet installed over a stainless sink" },
];

export type HomeProject = { type: string; image: StaticImageData; alt: string; href: string };

// City is shown only when the owner confirms where a photo was taken.
export const PROJECTS: HomeProject[] = [
  { type: "Exterior door & trim", image: pExtDoor, alt: "Cedar shingle cottage with a refinished black front door", href: "/gallery/exterior-painting" },
  { type: "Gazebo build", image: pGazebo, alt: "New wooden gazebo on a concrete pad", href: "/gallery/outdoor-projects" },
  { type: "Interior repaint", image: pInterior, alt: "Bright repainted bedroom with new trim paint", href: "/gallery/interior-painting" },
  { type: "Balcony rebuild", image: pDeck, alt: "Rebuilt second-floor balcony with new white railing", href: "/gallery/wood-repair-restoration" },
  { type: "Shutters & window trim", image: pShutters, alt: "Green painted shutters around an arched window", href: "/gallery/exterior-painting" },
  { type: "Deck coating & railing", image: pDeckPaint, alt: "Painted balcony deck with white railing", href: "/gallery/exterior-painting" },
];

export const WHY = [
  { title: "Clear, itemized pricing", text: "Ask for a written estimate and you get every task listed with its price — materials too, when needed." },
  { title: "We confirm every visit", text: "You hear from us the day before — or the evening before an early start. No guessing when we'll show up." },
  { title: "Owner-operated", text: "A small local company, not a call center. You deal directly with the people doing the work." },
  { title: "Insured", text: "General liability $1M per occurrence / $2M aggregate. Certificate of insurance available on request." },
];

export const STEPS = [
  { title: "Send a photo or call", text: "Text a few photos to (949) 383-6108, call, or use the form. Tell us what needs fixing." },
  { title: "Get a free estimate", text: "We reply with the price and next steps. Itemized in writing on request." },
  { title: "We confirm and show up", text: "We confirm your visit ahead of time and arrive ready to work." },
  { title: "Job done", text: "We finish the work. Businesses and property managers get an invoice." },
];

export const FAQ = [
  { q: "Do you charge for estimates?", a: "No — estimates are free. The fastest way is to text a few photos and a short description to (949) 383-6108. If we need to see the job in person, we'll set up a visit." },
  { q: "Can I get the estimate in writing?", a: "Yes. On request we send an itemized estimate by text or email: each task with its price, plus materials when they're needed." },
  { q: "Are you insured?", a: "Yes. Altek Pro LLC carries general liability insurance: $1M per occurrence / $2M aggregate. A certificate of insurance is available on request." },
  { q: "What areas do you serve?", a: "We're based in Irvine and work across Orange County — Lake Forest, Mission Viejo, Laguna Beach, Newport Beach, Costa Mesa, Dana Point and more. For farther cities, call or text us about your project." },
  { q: "What are your hours?", a: "Monday through Sunday, 8 AM to 8 PM." },
  { q: "Do you work with property managers and businesses?", a: "Yes. We work with homeowners, property managers and commercial clients, including repeat clients. Invoices are provided." },
  { q: "Do you confirm appointments?", a: "Always. We confirm the day before — or the evening before if the job starts in the morning." },
];
