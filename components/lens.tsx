"use client"

import { useCallback, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export type Lens = "builder" | "business"

const EVENT = "lenschange"

function readLens(): Lens {
  if (typeof document === "undefined") return "builder"
  return document.documentElement.getAttribute("data-lens") === "business" ? "business" : "builder"
}

export function setLens(next: Lens) {
  document.documentElement.setAttribute("data-lens", next)
  try {
    localStorage.setItem("lens", next)
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENT, { detail: next }))
}

/** Current lens for client components that need it in JS. Most text switches via CSS instead. */
export function useLens(): [Lens, (l: Lens) => void] {
  const [lens, setState] = useState<Lens>("builder")
  useEffect(() => {
    setState(readLens())
    const on = () => setState(readLens())
    window.addEventListener(EVENT, on)
    return () => window.removeEventListener(EVENT, on)
  }, [])
  const set = useCallback((l: Lens) => setLens(l), [])
  return [lens, set]
}

export function LensSwitch({ size = "md", className }: { size?: "sm" | "md"; className?: string }) {
  const [lens, set] = useLens()
  const sm = size === "sm"
  return (
    <div
      role="group"
      aria-label="Choose how to read this page"
      className={cn(
        "relative inline-grid grid-cols-2 rounded-full border hairline bg-ink-850/80 p-1 backdrop-blur",
        sm ? "text-[11px]" : "text-sm",
        className,
      )}
    >
      <span
        aria-hidden
        className="lens-thumb absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-accent shadow-[0_0_24px_-4px_var(--accent)] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
      />
      {(["builder", "business"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lens === l}
          onClick={() => set(l)}
          className={cn(
            `lens-label-${l} relative z-10 rounded-full font-medium capitalize text-paper-dim transition-colors duration-300 hover:text-paper`,
            sm ? "px-3 py-1" : "px-5 py-2",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
