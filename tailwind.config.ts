import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        emeraldDeep: "#0F5132",
        emeraldInk: "#123A2A",
        emeraldSoft: "#E7F3EC",
        cream: "#FBF7EC",
        gold: "#C8A44D",
        charcoal: "#202621"
      },
      boxShadow: {
        soft: "0 24px 60px rgba(15, 81, 50, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
