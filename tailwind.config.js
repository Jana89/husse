/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F4F1EA",
        paperdark: "#EDE8DC",
        ink: "#161613",
        muted: "#6B6759",
        line: "#D9D3C2",
        moss: "#3F5841",
        mossdark: "#2B3D2D",
        clay: "#B5563B",
        amber: "#C7913A",
        ok: "#3F5841",
        warn: "#C7913A",
        crit: "#B5563B",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        sans: ['"Inter Tight"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        "2xs": "0.6875rem",
      },
    },
  },
  plugins: [],
};
