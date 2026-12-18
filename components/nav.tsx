"use client"

import { useEffect, useState } from "react"
import { Menu, X, Command } from "lucide-react"
import { LensSwitch } from "@/components/lens"
import { links } from "@/lib/content"
import { cn } from "@/lib/utils"

export const sections = [
  { id: "edge", label: "Edge" },
  { id: "work", label: "Work" },
  { id: "map", label: "Markets" },
  { id: "journey", label: "Journey" },
  { id: "gallery", label: "Field notes" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
]

export function openPalette() {
  window.dispatchEvent(new Event("open-palette"))
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")
  const [isMac, setIsMac] = useState(false)

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform))
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener("scroll", onScroll)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
  }, [open])

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "border-b hairline bg-ink/75 backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Back to top">
            <span className="grid h-8 w-8 place-items-center rounded-lg border hairline bg-ink-850 font-serif text-lg italic leading-none text-accent transition-transform duration-300 group-hover:-rotate-6">
              m
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-paper sm:inline">Mulubrhan Legesse</span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-[13px] transition-colors",
                  active === s.id ? "text-paper" : "text-paper-mute hover:text-paper",
                )}
              >
                {s.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500",
                    active === s.id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <LensSwitch size="sm" className="hidden sm:inline-grid" />
            <button
              type="button"
              onClick={openPalette}
              className="hidden items-center gap-1.5 rounded-full border hairline px-2.5 py-1.5 font-mono text-[11px] text-paper-mute transition-colors hover:border-paper/30 hover:text-paper md:flex"
              aria-label="Open command menu"
            >
              {isMac ? <Command className="h-3 w-3" /> : <span>Ctrl</span>}K
            </button>
            <a
              href={links.upwork || "#contact"}
              target={links.upwork ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="hidden rounded-full bg-paper px-4 py-1.5 text-[13px] font-medium text-ink transition-all hover:bg-accent sm:block"
            >
              {links.upwork ? "Hire on Upwork" : "Hire me"}
            </a>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full border hairline text-paper lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile sheet */}
      <div
        className={cn(
          "fixed inset-0 z-[70] bg-ink/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="flex h-16 items-center justify-end px-5">
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border hairline"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-col gap-1 px-8 pt-6">
          {sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="font-serif text-5xl leading-tight text-paper transition-colors hover:text-accent"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {s.label}
            </a>
          ))}
          <div className="mt-10 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">Read this page as</span>
            <LensSwitch />
          </div>
        </div>
      </div>
    </>
  )
}
