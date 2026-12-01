/** @type {import('tailwindcss').Config} */
const grayVar = (step) => `rgb(var(--gray-${step}) / <alpha-value>)`;
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const themedGray = Object.fromEntries(steps.map((s) => [s, grayVar(s)]));

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/Components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/middleware/**/*.{js,jsx}",
  ],
  darkMode: ["class", '[data-theme="rbcdark"]'],
  theme: {
    extend: {
      // Gray utilities read CSS variables that flip in dark mode, so the many
      // hard-coded text-gray-700 / bg-gray-100 classes stay readable.
      colors: {
        gray: themedGray,
        slate: themedGray,
        neutral: themedGray,
        rbc: {
          ink: "rgb(var(--ink) / <alpha-value>)",
          muted: "rgb(var(--muted) / <alpha-value>)",
          surface: "rgb(var(--surface) / <alpha-value>)",
          brand: "rgb(var(--brand) / <alpha-value>)",
          accent: "rgb(var(--accent) / <alpha-value>)",
        },
      },
      fontFamily: {
        // Latin letters come from Inter, Bangla letters fall through to Kalpurush.
        sans: ["var(--font-latin)", "var(--font-bangla)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgb(15 23 42 / 0.06), 0 8px 24px -12px rgb(15 23 42 / 0.18)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    logs: false,
    darkTheme: "rbcdark",
    themes: [
      {
        rbc: {
          primary: "#3b2fc9",
          "primary-content": "#ffffff",
          secondary: "#e8742c",
          "secondary-content": "#ffffff",
          accent: "#f2b134",
          neutral: "#1f2033",
          "base-100": "#ffffff",
          "base-200": "#f5f4fb",
          "base-300": "#e7e5f3",
          "base-content": "#1c1b2e",
          info: "#2b7de9",
          success: "#1f9d6b",
          warning: "#e6a019",
          error: "#d9403a",
          "--rounded-btn": "0.85rem",
          "--rounded-box": "1.1rem",
        },
      },
      {
        rbcdark: {
          // Deep enough that existing white-on-primary text stays readable.
          primary: "#6455f0",
          "primary-content": "#ffffff",
          secondary: "#f39350",
          "secondary-content": "#1b0f05",
          accent: "#f5c35a",
          neutral: "#d9d7ee",
          "base-100": "#14131f",
          "base-200": "#1b1a2a",
          "base-300": "#272539",
          "base-content": "#e9e7f7",
          info: "#5aa3ff",
          success: "#3ccf91",
          warning: "#f5b94a",
          error: "#ff6b62",
          "--rounded-btn": "0.85rem",
          "--rounded-box": "1.1rem",
        },
      },
    ],
  },
};
