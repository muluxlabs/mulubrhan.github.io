"use client"

import { useEffect, useRef, useState } from "react"
import { profile, stats } from "@/lib/content"

/** Local time in Addis Ababa: remote clients care about overlap. */
export function LocalClock() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [])
  return (
    <span suppressHydrationWarning>
      {time ? `${time} in Addis Ababa (UTC+3)` : "Addis Ababa (UTC+3)"}
    </span>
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
