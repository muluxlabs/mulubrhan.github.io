import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm paper background. Follows the light in Addis (see globals.css)
        canvas: {
          DEFAULT: "color-mix(in srgb, var(--canvas) calc(<alpha-value> * 100%), transparent)",
          200: "color-mix(in srgb, var(--canvas) 94%, #6b4a1e)",
          300: "color-mix(in srgb, var(--canvas) 86%, #6b4a1e)",
        },
        card: "color-mix(in srgb, var(--card) calc(<alpha-value> * 100%), transparent)",
        // Ink text
        fg: {
          DEFAULT: "#221d17",
          dim: "#544c42",
          mute: "var(--mute)",
        },
        // Lens accent: morphs between builder (forest green) and business (terracotta).
        accent: "color-mix(in srgb, var(--accent) calc(<alpha-value> * 100%), transparent)",
        builder: "#2f6a4b",
        business: "#b04f28",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        hand: ["var(--font-hand)", "cursive"],
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
}

export default config
