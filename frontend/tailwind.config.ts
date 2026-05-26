import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}", 
  ],
  theme: {
    extend: {
      colors: {
        vm: {
          cyan: "#00AEEF",
          purple: "#4B2D83",
          green: "#8DC63F",
          red: "#E31837",
          yellow: "#FFF200",
          dark: "#1A1A1A",
          light: "#F4F7F6"
        }
      }
    },
  },
  plugins: [],
};
export default config;