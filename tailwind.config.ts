import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0c0d0b",
          900: "#111310",
          850: "#151713",
          800: "#1b1d19",
          700: "#262923",
          600: "#3a3d36",
        },
        paper: {
          DEFAULT: "#eeebe3",
          dim: "#b9b6ad",
          mute: "#8c8a83",
        },
        // Lens accent: morphs between builder (green) and business (amber).
        accent: "color-mix(in srgb, var(--accent) calc(<alpha-value> * 100%), transparent)",
        builder: "#9be15d",
        business: "#f5b544",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "76rem",
      },
    },
  },
  plugins: [],
}

export default config
