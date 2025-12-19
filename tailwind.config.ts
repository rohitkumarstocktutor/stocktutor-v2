import type { Config } from "tailwindcss";


const defaultTheme = require("tailwindcss/defaultTheme");
const colors = require("tailwindcss/colors");
const { default: flattenColorPalette } = require("tailwindcss/lib/util/flattenColorPalette");

const addVariablesForColors = ({ addBase, theme }: any) => {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
};

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        'gradient-yellow': 'linear-gradient(to bottom, rgb(218,161,27), rgb(122,100,44))',
        'gradient-purple': 'linear-gradient(to bottom, rgb(125,114,249), rgb(60,55,115))',
        'gradient-green': 'linear-gradient(to bottom, rgb(119,198,165), rgb(15,57,39))',
        'gradient-cyan': 'linear-gradient(to bottom, rgb(66,188,180), rgb(46,95,92))',
        'gradient-red': 'linear-gradient(to bottom, rgb(245,120,120), rgb(100,47,47))',
      },
      animation: {
        ticker: "ticker 20s linear infinite",
        scroll: "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        scroll: {
          to: { transform: "translate(calc(-50% - 0.5rem))" },
        },
      },
    },
  },
  plugins: [addVariablesForColors],
};

export default config;
