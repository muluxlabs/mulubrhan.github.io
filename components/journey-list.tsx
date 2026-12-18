"use client"

import { useMemo, useState } from "react"
import { journey, type JourneyItem } from "@/lib/content"
import { L } from "@/components/lens-text"
import { cn } from "@/lib/utils"

const filters: { id: "all" | JourneyItem["kind"]; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "work", label: "Work" },
  { id: "venture", label: "Ventures" },
  { id: "milestone", label: "Milestones" },
  { id: "learning", label: "Learning" },
]

const kindTone: Record<JourneyItem["kind"], string> = {
  work: "Work",
  venture: "Venture",
  milestone: "Milestone",
  learning: "Learning",
}

const listCls = "mt-4 max-w-2xl space-y-2 text-[15px] leading-relaxed text-paper-dim"

function Bullets({ items }: { items: string[] }) {
  return (
    <>
      {items.map((p) => (
        <li key={p} className="flex gap-3">
          <span className="mt-[10px] h-px w-3 shrink-0 bg-paper/30" />
          <span>{p}</span>
        </li>
      ))}
    </>
  )
}

export default function JourneyList() {
  const [f, setF] = useState<(typeof filters)[number]["id"]>("all")
  const items = useMemo(
    () => [...journey].sort((a, b) => b.sort - a.sort).filter((j) => f === "all" || j.kind === f),
    [f],
  )

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter the journey">
        {filters.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={f === x.id}
            onClick={() => setF(x.id)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-[13px] transition-all",
              f === x.id ? "border-paper bg-paper text-ink" : "hairline text-paper-mute hover:border-paper/30 hover:text-paper",
            )}
          >
            {x.label}
          </button>
        ))}
      </div>

      <ol className="relative">
        <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent via-paper/15 to-transparent md:left-[11.5rem]" />
        {items.map((j) => (
          <li key={j.title} className="fade-up relative grid gap-2 pb-12 pl-8 md:grid-cols-[10.5rem_1fr] md:gap-12 md:pl-0">
            <div className="md:pt-1 md:text-right">
              <span className="font-mono text-[12px] text-paper-mute">{j.when}</span>
            </div>
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 md:left-[11rem]",
                j.current ? "border-accent bg-accent shadow-[0_0_0_5px_color-mix(in_srgb,var(--accent)_20%,transparent)]" : "border-paper/30 bg-ink",
              )}
            />
            <div className="md:pl-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border hairline px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-paper-mute">
                  {kindTone[j.kind]}
                </span>
                {j.current && (
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    Now
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-serif text-[1.65rem] leading-tight text-paper">{j.title}</h3>
              <p className="mt-1 text-sm text-paper-dim">
                {j.org}
                {j.where && <span className="text-paper-mute"> · {j.where}</span>}
              </p>
              {j.lensed ? (
                <L
                  as="ul"
                  className={listCls}
                  builder={<Bullets items={j.lensed.builder} />}
                  business={<Bullets items={j.lensed.business} />}
                />
              ) : (
                <ul className={listCls}>
                  <Bullets items={j.points ?? []} />
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
