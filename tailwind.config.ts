import type { Config } from "tailwindcss";

/**
 * Altek Pro design tokens (redesign 2027).
 * Brand colors come from the logo: navy #244567 + orange #F7641A.
 * Old tokens (primary / accent / gray overrides) are kept so the
 * existing gallery pages keep their look until they are redesigned.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // legacy
        primary: {
          DEFAULT: "#E68130",
          hover: "#D67020",
        },
        accent: "#E68130",
        gray: {
          100: "#CFCFCF",
          200: "#B1B1B1",
          300: "#9C9E9F",
        },

        // new system
        navy: {
          50: "#F1F5F9",
          100: "#E2EAF2",
          200: "#C3D3E3",
          300: "#93AECB",
          400: "#5F83AA",
          500: "#3A6290",
          600: "#2C5078",
          700: "#244567", // logo navy
          800: "#1B3550",
          900: "#14283D",
          950: "#0E1C2B",
        },
        ember: {
          50: "#FFF4ED",
          100: "#FFE5D4",
          300: "#FFB088",
          400: "#FF8A4C",
          500: "#F7641A", // logo orange — fills, icons, text on dark
          600: "#E2550F",
          700: "#C2410C", // orange text on light backgrounds (AA)
        },
        sand: {
          50: "#FAF8F5",
          100: "#F4EFE8",
          200: "#E8E0D4",
          300: "#D6CBBB",
        },
        ink: "#0F1A26",
        muted: "#55606E",
      },
      fontFamily: {
        sans: ["var(--font-studio)", "system-ui", "sans-serif"],
        display: ["var(--font-studio)", "system-ui", "sans-serif"],
        montserrat: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        work: ["var(--font-work)", "system-ui", "sans-serif"],
        studio: ["var(--font-studio)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // 5-step scale: display / h2 / h3 / lead / body (+ small)
        display: ["clamp(2.5rem, 1.6rem + 3.6vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        h2: ["clamp(2rem, 1.5rem + 2vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        h3: ["1.375rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        lead: ["clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)", { lineHeight: "1.6" }],
        body: ["1rem", { lineHeight: "1.65" }],
        small: ["0.875rem", { lineHeight: "1.5" }],
      },
      borderRadius: {
        card: "1.25rem",
        btn: "0.875rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,26,38,0.04), 0 8px 24px -12px rgba(15,26,38,0.12)",
        lift: "0 2px 4px rgba(15,26,38,0.05), 0 22px 44px -18px rgba(15,26,38,0.28)",
        bar: "0 -8px 24px -10px rgba(15,26,38,0.18)",
      },
      maxWidth: {
        site: "80rem",
      },
    },
  },
  plugins: [],
};

export default config;
