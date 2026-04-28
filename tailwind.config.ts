import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"TT Norms Pro"', "Arial", "sans-serif"],
        inter: ["Inter", '"TT Norms Pro"', "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
