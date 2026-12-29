"use client"

import { useEffect, useRef, useState } from "react"
import { stats } from "@/lib/content"
import { ethiopianDate, ethiopianTime, worldTime } from "@/lib/addis"

/** Local time in Addis Ababa: remote clients care about overlap. Tap it for the way home counts. */
export function LocalClock() {
  const [now, setNow] = useState<Date | null>(null)
  const [local, setLocal] = useState(false)
  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [])
  if (!now) return <span>Addis Ababa (UTC+3)</span>
  const eth = ethiopianDate(now)
  return (
    <button
      type="button"
      onClick={() => setLocal((v) => !v)}
      aria-pressed={local}
      title={local ? "Back to world time" : "See it the Ethiopian way"}
      className="text-left underline decoration-fg/25 decoration-dotted underline-offset-4 transition-colors hover:text-fg sm:text-right"
    >
      {local ? (
        <span key="eth" className="fade-up block">
          {ethiopianTime(now)} · {eth.text}
          <span className="hand mt-1 block text-xl text-accent">
            yes, we&apos;re {eth.younger === 7 ? "seven" : "eight"} years younger here
          </span>
        </span>
      ) : (
        <span key="world" className="fade-up block">
          {worldTime(now)} in Addis Ababa (UTC+3)
        </span>
      )}
    </button>
  )
}

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(to)
  const started = useRef(false)
  useEffect(() => {
    if (!run || started.current) return
    started.current = true
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t0 = performance.now()
    const dur = 1400
    let raf = 0
    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    setN(0)
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [run, to])
  return <>{n}</>
}

export function Stats() {
  const ref = useRef<HTMLDListElement>(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setRun(true), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <dl ref={ref} className="mt-8 grid grid-cols-3 gap-4 sm:gap-8">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col gap-1">
          <dt className="order-2 text-[13px] leading-snug text-fg-mute">{s.label}</dt>
          <dd className="order-1 font-serif text-4xl text-fg sm:text-6xl">
            <CountUp to={s.value} run={run} />
            <span className="text-accent">{s.suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
