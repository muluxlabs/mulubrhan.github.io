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
      className="mt-6 grid overflow-hidden rounded-3xl border hairline bg-ink-900 lg:grid-cols-[17rem_1fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="border-b hairline p-6 lg:border-b-0 lg:border-r">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">The translation layer</p>
        <p className="mt-3 text-sm leading-relaxed text-paper-dim">
          The same work, explained twice: once for the engineers, once for the people who sign off.
        </p>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" role="tablist">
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
                k === i ? "bg-ink-700 text-paper" : "text-paper-mute hover:text-paper",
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
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-builder/80">In the repo</p>
          <p key={`b-${i}`} className="fade-up font-mono text-[15px] leading-relaxed text-paper/90 sm:text-base">
            <span className="text-builder">$ </span>
            {item.builder}
          </p>
        </div>
        <div className="flex items-center gap-3 text-paper-mute">
          <span className="h-px flex-1 bg-paper/10" />
          <ArrowDown className="h-4 w-4" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">said in the meeting</span>
          <span className="h-px flex-1 bg-paper/10" />
        </div>
        <div className="min-h-[7.5rem] sm:min-h-[6rem]">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-business/80">In the boardroom</p>
          <p className="font-serif text-2xl leading-snug text-paper sm:text-[1.75rem]">
            {typed}
            <span className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[2px] animate-pulse bg-business" />
          </p>
        </div>
      </div>
    </div>
  )
}
