import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "sky-dawn": "#FFF5E6",
        "sky-soft": "#FEF3F8",
        cloud: "#FFFFFF",
        peacock: {
          DEFAULT: "#0EA5A0",
          light: "#D6F5F4",
          dark: "#0B8A86",
        },
        saffron: {
          DEFAULT: "#FF8C00",
          light: "#FFF0D6",
          dark: "#FF6B00",
        },
        rose: {
          DEFAULT: "#FF6B9D",
          light: "#FFE8F3",
        },
        "sky-blue": "#87CEEB",
        leaf: "#4CAF50",
        amber: "#FFA726",
        "red-soft": "#EF5350",
        "text-dark": "#2D3142",
        "text-mid": "#6B7280",
        "text-light": "#9CA3AF",
      },
      fontFamily: {
        nunito: ["Nunito", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
        baloo: ["'Baloo 2'", "cursive"],
        spacemono: ["'Space Mono'", "monospace"],
      },
      borderRadius: {
        cute: "16px",
        card: "24px",
        pill: "50px",
      },
      boxShadow: {
        soft: "0 8px 32px rgba(14,165,160,0.12)",
        card: "0 4px 20px rgba(0,0,0,0.06)",
        "card-hover": "0 8px 30px rgba(0,0,0,0.10)",
      },
      animation: {
        "cloud-drift": "cloud-drift 45s linear infinite",
        "cloud-drift-slow": "cloud-drift 70s linear infinite",
        "float-bob": "float-bob 2.5s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
        "fade-up": "fade-up 0.6s ease-out",
        "spin-slow": "spin 2s linear infinite",
        "flip-in": "flip-in 0.3s ease-out",
      },
      keyframes: {
        "cloud-drift": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100vw)" },
        },
        "float-bob": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "flip-in": {
          "0%": { transform: "rotateX(90deg)", opacity: "0" },
          "100%": { transform: "rotateX(0deg)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
