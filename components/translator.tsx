"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown } from "lucide-react"
import { translations } from "@/lib/content"
import { cn } from "@/lib/utils"

const CYCLE_MS = 7000

/** The translation layer: one piece of work, said twice, for two different rooms. */
export default function Translator() {
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState(translations[0].business)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const item = translations[i]

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Type out the plain-language version each time the example changes.
  useEffect(() => {
    const full = translations[i].business
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(full)
      return
    }
    setTyped("")
    let n = 0
    const id = setInterval(() => {
      n += 2
      setTyped(full.slice(0, n))
      if (n >= full.length) clearInterval(id)
    }, 18)
    return () => clearInterval(id)
  }, [i])

  useEffect(() => {
    if (paused || !visible) return
    const id = setTimeout(() => setI((x) => (x + 1) % translations.length), CYCLE_MS)
    return () => clearTimeout(id)
  }, [i, paused, visible])

  return (
    <div
      ref={rootRef}
      data-reveal
      className="grid overflow-hidden rounded-2xl border hairline bg-card lg:grid-cols-[15rem_1fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="border-b hairline p-6 lg:border-b-0 lg:border-r">
        <p className="text-sm leading-relaxed text-fg-dim">Same work, said twice.</p>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" role="tablist">
          {translations.map((t, k) => (
            <button
              key={t.context}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => {
                setI(k)
                setPaused(true)
              }}
              className={cn(
                "relative shrink-0 overflow-hidden rounded-lg px-3 py-2 text-left text-[13px] transition-colors",
                k === i ? "bg-canvas-200 text-fg" : "text-fg-mute hover:text-fg",
              )}
            >
              {t.context}
              {k === i && !paused && visible && (
                <span
                  key={`bar-${i}`}
                  className="absolute bottom-0 left-0 h-[2px] bg-accent"
                  style={{ animation: `grow ${CYCLE_MS}ms linear forwards` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center gap-6 p-6 sm:p-10" aria-live="polite">
        <div>
          <p className="hand mb-2 text-xl text-builder">to the engineers</p>
          <p key={`b-${i}`} className="fade-up font-mono text-[14px] leading-relaxed text-fg-dim sm:text-[15px]">
            {item.builder}
          </p>
        </div>
        <ArrowDown className="h-4 w-4 text-fg-mute" />
        <div className="min-h-[7.5rem] sm:min-h-[6rem]">
          <p className="hand mb-2 text-xl text-business">to the people who sign off</p>
          <p className="font-serif text-2xl leading-snug text-fg sm:text-[1.75rem]">
            {typed}
            <span className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[2px] animate-pulse bg-business" />
          </p>
        </div>
      </div>
    </div>
  )
}
