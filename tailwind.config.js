module.exports = {
  mode: "jit",
  // purge: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  purge: ["./public/**/*.html", "./src/**/*.{js,jsx,ts,tsx,vue}"],
  darkMode: "class",

  theme: {
    screens: {
      // xs: "0px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        lochmara: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#0f766e",
          600: "#0d9488",
          700: "#115e59",
          800: "#134e4a",
          900: "#0a3a37",
        },
      },
      zIndex: {
        "-1": "-1",
      },
      backgroundImage: {
        "background-image": "url('/home/bg.svg')",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
