import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#EEF2ED",
        card: "#FBFCFA",
        ink: "#17241D",
        inkmuted: "#4A554E",
        leaf: {
          DEFAULT: "#2F6B4F",
          light: "#E4EFE8",
        },
        amber: {
          DEFAULT: "#C88A2E",
          light: "#F7ECD9",
        },
        clay: {
          DEFAULT: "#B14B3A",
          light: "#F6E4E0",
        },
        slate: {
          DEFAULT: "#64707A",
          light: "#E7EAEC",
        },
        line: "#DCE3DD",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-plex)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
