import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2557D6",   // Sapphire Blue
          secondary: "#4F7DE8", // Azure
          dark: "#1B3F9E",      // Deep blue (for footer / contrast surfaces)
          accent: "#F0A92B",    // Amber
        },
        surface: {
          light: "#FFFFFF",
          muted: "#F4F7FC",     // Cool light blue-gray
          tint: "#EAF0FB",      // Soft blue tint
        },
        text: {
          main: "#1C2536",      // Ink
          muted: "#5B6577",     // Slate
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
