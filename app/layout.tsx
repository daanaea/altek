import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, Inter, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/constants";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PhoneClickTracking from "@/components/PhoneClickTracking";
import MobileActionBar from "@/components/site/MobileActionBar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  verification: {
    google: "S-lgJhPVAehCKNsvGnfFqC3yR8FYLzsErtW-gQX7XrY",
  },

  title: {
    default: "Altek Pro LLC | Local Handyman in Orange County, CA",
    template: "%s | Altek Pro",
  },

  description:
    "Professional handyman services in Orange County, California. Drywall repair, painting, installations, home repairs and more.",

  keywords: [
    "handyman",
    "Orange County handyman",
    "Irvine handyman",
    "home repair",
    "drywall repair",
    "interior painting",
    "door repair",
    "TV mounting",
    "furniture assembly",
    "bathroom repairs",
    "Orange County",
    "Irvine",
  ],

  authors: [{ name: "Altek Pro LLC" }],
  creator: "Altek Pro LLC",
  publisher: "Altek Pro LLC",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Altek Pro",
    title: "Altek Pro LLC | Local Handyman Services",
    description:
      "Professional drywall and handyman services throughout Orange County, California.",
    images: [
      {
        url: "/images/logo.svg",
        alt: "Altek Pro LLC",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Altek Pro LLC | Local Handyman Services",
    description:
      "Professional drywall and handyman services throughout Orange County, California.",
    images: ["/images/logo.svg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// Google Ads / GA4 tag: loads on production exactly as before.
// It is skipped on Vercel Preview builds and in local dev, so test clicks
// on preview links never count as real Ads conversions.
const LOAD_GOOGLE_TAG =
  process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${fraunces.variable} ${montserrat.variable} font-sans antialiased`}
      >
        {LOAD_GOOGLE_TAG && (
          <>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=AW-17999843147"
              strategy="afterInteractive"
            />

            <Script id="google-ads-tag" strategy="afterInteractive">
              {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17999843147');
          `}
            </Script>
          </>
        )}

        <PhoneClickTracking />

        <Header />

        <div id="main">{children}</div>

        <Footer />

        <MobileActionBar />

        <Analytics />
      </body>
    </html>
  );
}