"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react"
import { gallery, galleryChapters, type GalleryItem } from "@/lib/content"
import SectionHead from "@/components/section-head"
import { cn } from "@/lib/utils"

const spanCls: Record<GalleryItem["span"], string> = {
  tall: "row-span-2",
  xtall: "row-span-3",
  wide: "col-span-2 row-span-2",
  hero: "col-span-2 row-span-4",
}

/** Short muted clip that plays only while on screen, like a live photo. */
function LoopVideo({ item }: { item: GalleryItem }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.4,
    })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <video
      ref={ref}
      src={item.src}
      poster={item.poster}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover"
    />
  )
}

function Tile({ item, onOpen, index }: { item: GalleryItem; onOpen: () => void; index: number }) {
  const thumb = item.type === "video" ? item.poster! : item.src
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "fade-up group relative overflow-hidden rounded-2xl border hairline bg-ink-800 text-left",
        spanCls[item.span],
      )}
      style={{ animationDelay: `${index * 45}ms` }}
      aria-label={`Open: ${item.caption}`}
    >
      {item.loop ? (
        <LoopVideo item={item} />
      ) : (
        <Image
          src={thumb}
          alt={item.caption}
          fill
          sizes={item.span === "wide" || item.span === "hero" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
          className={cn(
            "object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]",
            item.span === "hero" && "object-[50%_60%]",
          )}
        />
      )}

      {item.type === "video" && !item.loop && (
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-paper backdrop-blur">
          <Play className="h-3 w-3 fill-current" /> Video
        </span>
      )}
      {item.loop && (
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-paper backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" /> Live
        </span>
      )}

      {item.type === "video" && !item.loop && (
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-paper/90 text-ink shadow-xl transition-transform duration-300 group-hover:scale-110">
            <Play className="h-5 w-5 translate-x-0.5 fill-current" />
          </span>
        </span>
      )}

      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent p-4 pt-14 transition-all duration-500 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100">
        <span className="block text-[13px] leading-snug text-paper sm:text-sm">{item.caption}</span>
        {(item.place || item.date) && (
          <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-paper-mute">
            {[item.place, item.date].filter(Boolean).join(" · ")}
          </span>
        )}
      </span>
    </button>
  )
}

export default function Gallery() {
  const chapters = useMemo(() => galleryChapters.filter((c) => gallery.some((g) => g.chapter === c.id)), [])
  const [chapter, setChapter] = useState(chapters[0]?.id ?? "")
  const [open, setOpen] = useState<number | null>(null)
  const touchX = useRef<number | null>(null)
  const filmRef = useRef<HTMLDivElement>(null)

  const items = useMemo(() => gallery.filter((g) => g.chapter === chapter), [chapter])
  const chIndex = chapters.findIndex((c) => c.id === chapter)
  const current = chapters[chIndex]
  const next = chapters[(chIndex + 1) % chapters.length]

  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null)
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    filmRef.current?.querySelector<HTMLElement>(`[data-i="${open}"]`)?.scrollIntoView({ inline: "center", block: "nearest" })
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open, step])

  if (!chapters.length) return null
  const cur = open !== null ? items[open] : null

  return (
    <section id="gallery" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHead
        index="05"
        label="Field notes"
        title={
          <>
            Off the screen,
            <br />
            <em className="text-accent">on the ground.</em>
          </>
        }
      >
        The trust a client feels in a meeting starts long before it. Here is some of the road: classrooms, conferences,
        campuses and the people along the way.
      </SectionHead>

      {/* Chapter selector */}
      <div data-reveal className="mb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Chapters">
          {chapters.map((c, k) => {
            const count = gallery.filter((g) => g.chapter === c.id).length
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={chapter === c.id}
                onClick={() => setChapter(c.id)}
                className={cn(
                  "group shrink-0 rounded-2xl border px-4 py-2.5 text-left transition-all",
                  chapter === c.id ? "border-paper bg-paper text-ink" : "hairline text-paper-dim hover:border-paper/30 hover:text-paper",
                )}
              >
                <span className={cn("block font-mono text-[10px]", chapter === c.id ? "text-ink/60" : "text-paper-mute")}>
                  Ch. {k + 1} · {count}
                </span>
                <span className="block font-serif text-lg leading-tight">{c.title}</span>
              </button>
            )
          })}
        </div>
      </div>

      <p key={`intro-${chapter}`} className="fade-up mb-8 max-w-2xl text-[16px] leading-relaxed text-paper-dim">
        {current?.intro}
      </p>

      <div key={chapter} className="grid grid-flow-dense auto-rows-[120px] grid-cols-2 gap-3 sm:auto-rows-[170px] md:grid-cols-4 lg:auto-rows-[190px]">
        {items.map((g, i) => (
          <Tile key={g.src} item={g} index={i} onOpen={() => setOpen(i)} />
        ))}
      </div>

      {chapters.length > 1 && (
        <button
          type="button"
          onClick={() => {
            setChapter(next.id)
            document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="group mt-10 flex w-full items-center justify-between gap-4 border-t hairline pt-6 text-left"
        >
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-paper-mute">Next chapter</span>
            <span className="mt-1 block font-serif text-3xl text-paper transition-colors group-hover:text-accent">{next.title}</span>
          </span>
          <ArrowRight className="h-6 w-6 text-paper-mute transition-all group-hover:translate-x-1 group-hover:text-accent" />
        </button>
      )}

      {/* Lightbox */}
      {cur && (
        <div
          className="fixed inset-0 z-[85] flex flex-col bg-ink/[0.97] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={cur.caption}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
            touchX.current = null
          }}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">
              {current?.title} · {open! + 1}/{items.length}
            </span>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="grid h-10 w-10 place-items-center rounded-full border hairline text-paper hover:bg-ink-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4" onClick={() => setOpen(null)}>
            <div key={cur.src} className="fade-up flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
              {cur.type === "video" ? (
                <video
                  src={cur.src}
                  poster={cur.poster}
                  controls
                  autoPlay
                  playsInline
                  loop={cur.loop}
                  className="max-h-[68vh] w-auto max-w-full rounded-xl bg-black"
                />
              ) : (
                <Image
                  src={cur.src}
                  alt={cur.caption}
                  width={1400}
                  height={1400}
                  sizes="90vw"
                  className="h-auto max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
                  priority
                />
              )}
              <p className="mt-4 max-w-xl text-center text-[15px] text-paper">{cur.caption}</p>
              {(cur.place || cur.date) && (
                <p className="mt-1 font-mono text-[11px] text-paper-mute">{[cur.place, cur.date].filter(Boolean).join(" · ")}</p>
              )}
            </div>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border hairline text-paper hover:bg-ink-700 sm:grid"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(1)
                  }}
                  className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border hairline text-paper hover:bg-ink-700 sm:grid"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Filmstrip */}
          <div ref={filmRef} className="flex justify-start gap-2 overflow-x-auto px-5 py-4 sm:justify-center">
            {items.map((g, i) => (
              <button
                key={g.src}
                type="button"
                data-i={i}
                onClick={() => setOpen(i)}
                aria-label={g.caption}
                className={cn(
                  "relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                  i === open ? "border-accent opacity-100" : "border-transparent opacity-45 hover:opacity-80",
                )}
              >
                <Image src={g.type === "video" ? g.poster! : g.src} alt="" fill sizes="56px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
