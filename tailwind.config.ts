import type { Config } from "tailwindcss";

/**
 * Design tokens. Legacy names (brand-*, surface-*, text-*) are kept so the
 * portal/admin screens inherit the new palette, but their values now come
 * from the seal: deep navy ink, brass, and warm paper.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: {
      none: "0",
      sm: "2px",
      DEFAULT: "2px",
      md: "3px",
      lg: "4px",
      xl: "6px",
      "2xl": "8px",
      "3xl": "10px",
      full: "9999px",
    },
    extend: {
      colors: {
        brand: {
          primary: "#1B2B4B", // Seal navy
          secondary: "#2F4470",
          dark: "#101B33", // Deepest navy (footer, dark bands)
          accent: "#B08A3E", // Brass (on dark surfaces)
        },
        brass: {
          DEFAULT: "#B08A3E",
          deep: "#7E5F1E", // brass for text on paper (AA)
        },
        seal: "#9A2F2B", // vermilion, used only for the stamp
        surface: {
          light: "#FBF8F1",
          muted: "#F2ECDF", // paper, shaded
          tint: "#E8E0CE", // paper, deeper
        },
        paper: "#F7F2E7",
        rule: "#D9CFB8",
        text: {
          main: "#17213A",
          muted: "#505A6E",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
