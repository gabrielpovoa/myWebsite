import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // PHP-inspired accent
        accent: {
          50: "#f1f1fb",
          100: "#e2e3f6",
          300: "#a9abe0",
          400: "#8d90d4",
          500: "#777bb4",
          600: "#5f63a0",
          700: "#4c4f84",
        },
      },
    },
  },
  plugins: [],
};
export default config;
