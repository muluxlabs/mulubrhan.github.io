import type React from "react"
import { edge } from "@/lib/content"
import SectionHead from "@/components/section-head"
import Translator from "@/components/translator"

export default function Edge() {
  return (
    <section id="edge" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHead
        index="01"
        label="What sets me apart"
        title={
          <>
            Code is cheap now.
            <br />
            <em className="text-accent">Judgment isn&apos;t.</em>
          </>
        }
      >
        {edge.intro}
      </SectionHead>

      <div className="grid gap-px overflow-hidden rounded-3xl border hairline bg-paper/[0.07] md:grid-cols-3">
        {edge.points.map((p, i) => (
          <div
            key={p.title}
            data-reveal
            style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
            className="spotlight bg-ink p-7 sm:p-9"
          >
            <span className="font-mono text-xs text-accent">0{i + 1}</span>
            <h3 className="mt-6 font-serif text-[1.9rem] leading-tight text-paper">{p.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-paper-dim">{p.body}</p>
          </div>
        ))}
      </div>

      <Translator />
    </section>
  )
}
