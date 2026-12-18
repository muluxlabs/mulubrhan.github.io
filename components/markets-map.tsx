"use client"

import { useEffect, useRef, useState } from "react"
import { places, type Place } from "@/lib/content"
import { cn } from "@/lib/utils"

// Equirectangular projection over the region we care about.
const LON0 = -2
const LAT0 = 30
const K = 10
const W = 820
const H = 560
const px = (p: Pick<Place, "lon" | "lat">) => ({ x: (p.lon - LON0) * K, y: (LAT0 - p.lat) * K })

// Label nudges so the East-African cluster stays readable.
const labelOffset: Record<string, [number, number, "start" | "end"]> = {
  addis: [12, -8, "start"],
  nairobi: [12, 14, "start"],
  kampala: [-12, -6, "end"],
  kigali: [-12, 16, "end"],
  lagos: [12, 4, "start"],
  portlouis: [12, 4, "start"],
  abudhabi: [-12, -6, "end"],
  rajkot: [-12, -8, "end"],
  mumbai: [12, 18, "start"],
}

const kindLabel: Record<Place["kind"], string> = {
  home: "Home base",
  hq: "Studied & worked",
  market: "Market I sold into",
  visit: "Latest trip",
}

function arc(a: Place, b: Place) {
  const p = px(a)
  const q = px(b)
  const mx = (p.x + q.x) / 2
  const my = (p.y + q.y) / 2
  const dx = q.x - p.x
  const dy = q.y - p.y
  const len = Math.hypot(dx, dy)
  const bend = Math.min(len * 0.22, 90)
  return `M${p.x} ${p.y} Q${mx + (dy / len) * bend} ${my - (dx / len) * bend} ${q.x} ${q.y}`
}

export default function MarketsMap() {
  const [sel, setSel] = useState("addis")
  const [drawn, setDrawn] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const hq = places.find((p) => p.id === "rajkot")!
  const home = places.find((p) => p.id === "addis")!
  const current = places.find((p) => p.id === sel)!

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setDrawn(true), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} data-reveal className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="relative overflow-hidden rounded-3xl border hairline bg-ink-900">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Map of the markets and places in this career">
          {/* Graticule */}
          <g stroke="rgba(238,235,227,.05)" strokeWidth="1">
            {Array.from({ length: 9 }, (_, i) => (
              <line key={`v${i}`} x1={(i * 10 + 2) * K} y1="0" x2={(i * 10 + 2) * K} y2={H} />
            ))}
            {Array.from({ length: 6 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 10 * K} x2={W} y2={i * 10 * K} />
            ))}
          </g>
          <line x1="0" y1={LAT0 * K} x2={W} y2={LAT0 * K} stroke="rgba(238,235,227,.12)" strokeDasharray="2 6" />
          <text x="8" y={LAT0 * K - 8} className="fill-paper-mute font-mono text-[10px]" opacity=".6">
            0° EQUATOR
          </text>
          {[
            ["AFRICA", 150, 400],
            ["ARABIAN SEA", 640, 200],
            ["INDIAN OCEAN", 520, 400],
            ["RED SEA", 360, 120],
          ].map(([t, x, y]) => (
            <text key={t as string} x={x} y={y} className="fill-paper-mute font-mono text-[11px] tracking-[0.4em]" opacity=".35">
              {t}
            </text>
          ))}

          {/* Remit arcs from the Rajkot office to every market */}
          <g fill="none" strokeWidth="1.3">
            {places
              .filter((p) => p.kind === "market")
              .map((p, i) => (
                <path
                  key={p.id}
                  d={arc(hq, p)}
                  pathLength={1}
                  stroke="var(--accent)"
                  strokeOpacity={sel === p.id ? 0.95 : 0.28}
                  strokeDasharray="1"
                  strokeDashoffset={drawn ? 0 : 1}
                  style={{ transition: `stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1) ${i * 120}ms, stroke-opacity .3s` }}
                />
              ))}
            <path
              d={arc(home, places.find((p) => p.id === "mumbai")!)}
              stroke="rgba(238,235,227,.35)"
              strokeDasharray="3 6"
            />
          </g>

          {/* Points */}
          {places.map((p) => {
            const { x, y } = px(p)
            const [dx, dy, anchor] = labelOffset[p.id] ?? [12, 4, "start"]
            const on = sel === p.id
            const big = p.kind === "home" || p.kind === "hq"
            return (
              <g
                key={p.id}
                className="cursor-pointer"
                onMouseEnter={() => setSel(p.id)}
                onClick={() => setSel(p.id)}
                tabIndex={0}
                role="button"
                aria-label={`${p.city}, ${p.country}`}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSel(p.id)}
                onFocus={() => setSel(p.id)}
              >
                <circle cx={x} cy={y} r="18" fill="transparent" />
                {(on || p.kind === "home") && <circle cx={x} cy={y} r="6" fill="var(--accent)" className="pulse-ring" />}
                <circle
                  cx={x}
                  cy={y}
                  r={big ? 6 : 4.5}
                  fill={on ? "var(--accent)" : p.kind === "visit" ? "#eeebe3" : "#0c0d0b"}
                  stroke={p.kind === "visit" ? "#eeebe3" : "var(--accent)"}
                  strokeWidth="1.6"
                  style={{ transition: "fill .3s" }}
                />
                <text
                  x={x + dx}
                  y={y + dy}
                  textAnchor={anchor}
                  className={cn("font-mono text-[12px] transition-all", on ? "fill-paper" : "fill-paper-mute")}
                >
                  {p.kind === "hq" || p.kind === "visit" ? p.city : p.country}
                </text>
              </g>
            )
          })}
        </svg>
        <div className="pointer-events-none absolute bottom-4 left-5 flex flex-wrap gap-4 font-mono text-[10px] text-paper-mute">
          <span className="flex items-center gap-1.5">
            <span className="h-px w-5 bg-accent" /> regional remit
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-5 border-t border-dashed border-paper/40" /> 2026 trip
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div key={current.id} className="fade-up rounded-3xl border hairline bg-ink-900 p-6" aria-live="polite">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{kindLabel[current.kind]}</p>
          <h3 className="mt-3 font-serif text-3xl text-paper">
            {current.kind === "market" ? current.country : current.city}
          </h3>
          <p className="text-sm text-paper-mute">{current.kind === "market" ? "Country market" : current.country}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-paper-dim">{current.note}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {places.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSel(p.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition-colors",
                sel === p.id ? "border-accent/60 bg-accent/10 text-paper" : "hairline text-paper-mute hover:text-paper",
              )}
            >
              {p.kind === "hq" || p.kind === "visit" ? p.city : p.country}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
