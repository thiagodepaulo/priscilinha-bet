import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1a6b2a",
        secondary: "#f5a623",
      },
    },
  },
  plugins: [],
};

export default config;
