"use client"

import { useEffect, useState } from "react"
import { addisLight, lights, type Light } from "@/lib/addis"

const say: Record<Light, string> = {
  dawn: "dawn",
  day: "daylight",
  dusk: "dusk",
  night: "night",
}

/** Keeps the page in Addis light, and lets visitors peek at the other hours. */
export default function AddisLight() {
  const [real, setReal] = useState<Light | null>(null)
  const [peek, setPeek] = useState<Light | null>(null)

  useEffect(() => {
    const tick = () => setReal(addisLight(Date.now()))
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [])

  const shown = peek ?? real
  useEffect(() => {
    if (!shown) return
    const root = document.documentElement
    root.setAttribute("data-light", shown)
    // Matches the phone's browser bar to the paper once the colour has settled.
    const id = setTimeout(() => {
      const c = getComputedStyle(root).getPropertyValue("--canvas").trim()
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", c)
    }, 1700)
    return () => clearTimeout(id)
  }, [shown])

  const next = () => {
    if (!shown || !real) return
    const n = lights[(lights.indexOf(shown) + 1) % lights.length]
    setPeek(n === real ? null : n)
  }

  return (
    <button
      type="button"
      onClick={next}
      title="See this page in another light"
      className="hand -rotate-1 text-left text-xl text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent/50"
    >
      {!shown
        ? "lit by the sun in Addis"
        : peek
          ? `this is Addis at ${peek === "day" ? "midday" : say[peek]}`
          : `it's ${say[shown]} in Addis, so it's ${say[shown]} here too`}
    </button>
  )
}
