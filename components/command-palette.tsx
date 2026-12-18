"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowRight, Copy, ExternalLink, Hash, Repeat, Search } from "lucide-react"
import { links, profile } from "@/lib/content"
import { sections } from "@/components/nav"
import { setLens } from "@/components/lens"
import { cn } from "@/lib/utils"

type Item = { id: string; label: string; hint: string; icon: typeof Hash; run: () => void }

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState("")
  const [idx, setIdx] = useState(0)
  const [toast, setToast] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    const ext = (url: string) => () => window.open(url, "_blank", "noopener")
    const list: Item[] = [
      ...sections.map((s) => ({ id: s.id, label: s.label, hint: "Jump to section", icon: Hash, run: go(s.id) })),
      {
        id: "lens-builder",
        label: "Builder lens",
        hint: "Read everything as an engineer",
        icon: Repeat,
        run: () => setLens("builder"),
      },
      {
        id: "lens-business",
        label: "Business lens",
        hint: "Read everything as a decision-maker",
        icon: Repeat,
        run: () => setLens("business"),
      },
      {
        id: "copy-email",
        label: "Copy email address",
        hint: profile.email,
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(profile.email)
          setToast("Email copied")
        },
      },
      { id: "linkedin", label: "LinkedIn", hint: "Open profile", icon: ExternalLink, run: ext(links.linkedin) },
      { id: "github", label: "GitHub", hint: "Open profile", icon: ExternalLink, run: ext(links.github) },
      { id: "source", label: "View this site's source", hint: "Next.js · TypeScript · Tailwind", icon: ExternalLink, run: ext(links.source) },
    ]
    if (links.upwork) list.push({ id: "upwork", label: "Hire on Upwork", hint: "Open profile", icon: ExternalLink, run: ext(links.upwork) })
    return list
  }, [])

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    return t ? items.filter((i) => (i.label + " " + i.hint).toLowerCase().includes(t)) : items
  }, [q, items])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === "Escape") setOpen(false)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener("open-palette", onOpen)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("open-palette", onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQ("")
      setIdx(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => setIdx(0), [q])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(""), 1800)
    return () => clearTimeout(t)
  }, [toast])

  const run = (item?: Item) => {
    if (!item) return
    setOpen(false)
    item.run()
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-ink/70 px-4 pt-[14vh] backdrop-blur-sm"
          onMouseDown={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border hairline bg-ink-850 shadow-2xl shadow-black/60"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b hairline px-4">
              <Search className="h-4 w-4 text-paper-mute" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault()
                    setIdx((i) => Math.min(i + 1, filtered.length - 1))
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault()
                    setIdx((i) => Math.max(i - 1, 0))
                  } else if (e.key === "Enter") run(filtered[idx])
                }}
                placeholder="Jump to, switch lens, copy email…"
                className="h-14 flex-1 bg-transparent text-[15px] text-paper outline-none placeholder:text-paper-mute"
                aria-label="Search commands"
              />
              <kbd className="rounded border hairline px-1.5 py-0.5 font-mono text-[10px] text-paper-mute">esc</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-paper-mute">Nothing matches.</li>}
              {filtered.map((item, i) => (
                <li key={item.id} role="option" aria-selected={i === idx}>
                  <button
                    type="button"
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => run(item)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                      i === idx ? "bg-ink-700 text-paper" : "text-paper-dim",
                    )}
                  >
                    <item.icon className={cn("h-4 w-4", i === idx ? "text-accent" : "text-paper-mute")} />
                    <span className="text-sm">{item.label}</span>
                    <span className="ml-auto truncate text-xs text-paper-mute">{item.hint}</span>
                    {i === idx && <ArrowRight className="h-3.5 w-3.5 text-accent" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <div
        aria-live="polite"
        className={cn(
          "fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink shadow-xl transition-all duration-300",
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        {toast}
      </div>
    </>
  )
}
