import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "studio-black": "#050505",
        "studio-gold": "#D4AF37",
        "studio-gold-dim": "#8A7122",
        "studio-blue": "#00F0FF",
        "studio-slate": "#1A1A24",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-cinzel)", "serif"],
      },
      backgroundImage: {
        "chess-gradient": "radial-gradient(circle at center, #1A1A24 0%, #050505 100%)",
        "gold-glow": "conic-gradient(from 180deg at 50% 50%, #D4AF37 0deg, #8A7122 180deg, #D4AF37 360deg)",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
