import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mor Pankh — Wine Night palette (colors sampled from the printed/PDF menu)
        cream:    "#FBF6F3",   // warm paper white — text on dark, light elements
        navy:     "#160406",   // darkest bg — footer, nav strip
        sky:      "#200609",   // dark card surface
        charcoal: "#1C0507",   // slightly lifted dark surface
        fawn:     "#22080B",   // section alt dark bg
        "fawn-light": "#170506", // main page bg
        "fawn-dark":  "#8C0F2A", // maroon accent alias
        secondary:    "#170506", // page bg alias
        orange:   "#8C0F2A",   // menu deep maroon/burgundy — primary CTAs
        yellow:   "#D0435C",   // rose-wine highlight — prices, badges
        magenta:  "#4A0014",   // deep wine — hover/specials
        leaf:     "#6E0F28",   // wine accent (legacy token)
        onyx:     "#FBF6F3",   // body text (warm off-white on dark)
        // compatibility aliases
        vanilla:      "#8C0F2A",
        rose:         "#8C0F2A",
        sage:         "#6E0F28",
        crimson:      "#4A0014",
        "spice-red":  "#4A0014",
        "gray-mid":   "#A8949B",   // secondary text
        "gray-light": "#4A2A30",   // muted/borders
      },
      fontFamily: {
        serif:   ["var(--font-bebas)", "Impact", "sans-serif"],
        sans:    ["var(--font-montserrat)", "system-ui", "sans-serif"],
        accent:  ["var(--font-great-vibes)", "cursive"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in":    "fadeIn 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
