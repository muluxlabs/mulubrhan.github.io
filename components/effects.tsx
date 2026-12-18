"use client"

import { useEffect } from "react"

/**
 * One observer for the whole page:
 *  - adds .is-in to [data-reveal] elements as they scroll into view
 *  - feeds cursor position to .spotlight cards (CSS draws the glow)
 */
export default function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in")
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    )
    const observe = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el))
    observe(document)

    // Elements rendered later (filters, gallery) get picked up too.
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => n instanceof HTMLElement && (n.matches("[data-reveal]") ? io.observe(n) : observe(n)))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.(".spotlight") as HTMLElement | null
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty("--mx", `${e.clientX - r.left}px`)
      card.style.setProperty("--my", `${e.clientY - r.top}px`)
    }
    window.addEventListener("pointermove", onMove, { passive: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      window.removeEventListener("pointermove", onMove)
    }
  }, [])
  return null
}
