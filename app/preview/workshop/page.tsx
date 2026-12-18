import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import HeroWorkshop from "@/components/home/workshop/HeroWorkshop";
import TrustBand from "@/components/home/workshop/TrustBand";
import ServicesWorkshop from "@/components/home/workshop/ServicesWorkshop";

// SKETCH of the "workshop" direction for the owner. Not indexed; removed after the decision.
const archivo = Archivo({ subsets: ["latin"], variable: "--font-work", display: "swap", axes: ["wdth"] });

export const metadata: Metadata = {
  title: "Preview — Workshop sketch",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <main className={archivo.variable}>
      <HeroWorkshop />
      <TrustBand />
      <ServicesWorkshop />
    </main>
  );
}
