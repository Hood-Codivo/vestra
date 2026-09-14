import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        vestra: {
          bg: "#070712",
          surface: "#10101d",
          border: "rgba(255, 255, 255, 0.1)",
          text: "#f7f7fb",
          textMuted: "#9ca3af",
          textDark: "#101827",
          textDarkMuted: "#5f6b7a",
          accent: "#c8a05a",
          accentHover: "#a98a56",
          cream: "#f6f2e9",
          sidebar: "#0c2620",
          sidebarDeep: "#081a15",
          teal: "#2f8f7a",
          ink: "#0F2D26",
        },
        landing: {
          bg: "#0c2620",
          bgDeep: "#081a15",
          cream: "#f6f2e9",
          ink: "#132a22",
          gold: "#c8a05a",
          goldMuted: "#a98a56",
        },
      },
      fontFamily: {
        sans: ['"TT Norms Pro"', "Arial", "sans-serif"],
        inter: ["Inter", '"TT Norms Pro"', "Arial", "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", "serif"],
        newsreader: ['"Newsreader"', "Georgia", "serif"],
      },
      backgroundImage: {
        "glow-purple":
          "radial-gradient(circle at top right, rgba(167, 139, 250, 0.22), transparent 36rem)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.03))",
        "card-gradient-light":
          "linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(241, 245, 249, 0.86))",
      },
      boxShadow: {
        glow: "0 0 30px rgba(167, 139, 250, 0.28)",
      },
    },
  },
  plugins: [],
} satisfies Config;
