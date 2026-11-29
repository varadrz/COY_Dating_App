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
        coy: {
          coral: "#FF4458",
          pink: "#FF6B8B",
          dark: "#111418",
          card: "#1E222B",
          muted: "#8E95A2",
          border: "#2A2E39",
        },
      },
    },
  },
  plugins: [],
};
export default config;
