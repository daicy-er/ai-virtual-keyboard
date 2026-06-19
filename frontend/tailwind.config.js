export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: "#00f0ff",
          purple: "#ff00ff",
          pink: "#ff006e",
        },
        dark: {
          900: "#0a0e27",
          800: "#1a1f3a",
          700: "#2d3561",
        },
      },
    },
  },
  plugins: [],
}