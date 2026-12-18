import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm paper background
        canvas: {
          DEFAULT: "#f3eee5",
          200: "#e9e2d5",
          300: "#ddd4c4",
        },
        card: "#faf7f1",
        // Ink text
        fg: {
          DEFAULT: "#221d17",
          dim: "#544c42",
          mute: "#8a8174",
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
