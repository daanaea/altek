import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import HeroStudio from "@/components/home/studio/HeroStudio";
import ServicesIndex from "@/components/home/studio/ServicesIndex";

// SKETCH v2 for the owner. Not indexed; removed after the decision.
const geist = Geist({ subsets: ["latin"], variable: "--font-studio", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Preview — Studio sketch",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <main className={`${geist.variable} ${mono.variable}`}>
      <HeroStudio />
      <ServicesIndex />
    </main>
  );
}
