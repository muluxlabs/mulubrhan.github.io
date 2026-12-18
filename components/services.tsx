import type React from "react"
import { gallery, process, services } from "@/lib/content"
import SectionHead from "@/components/section-head"

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHead
        index={gallery.length ? "06" : "05"}
        label="Work with me"
        title={
          <>
            Where I&apos;m
            <br />
            <em className="text-accent">most useful.</em>
          </>
        }
      >
        Four kinds of engagement where being both the builder and the person who understands the buyer makes the
        biggest difference.
      </SectionHead>

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s, i) => (
          <article
            key={s.id}
            data-reveal
            style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
            className="spotlight group flex flex-col rounded-3xl border hairline bg-ink-900 p-7 transition-colors hover:border-paper/20 sm:p-9"
          >
            <div className="flex items-start justify-between gap-6">
              <h3 className="font-serif text-[2rem] leading-tight text-paper">{s.title}</h3>
              <span className="font-mono text-xs text-paper-mute transition-colors group-hover:text-accent">0{i + 1}</span>
            </div>
            <p className="mt-4 flex-1 text-[15px] leading-relaxed text-paper-dim">{s.body}</p>
            <p className="mt-6 border-t hairline pt-4 text-[13px] text-paper-mute">
              <span className="text-accent">Good fit:</span> {s.fit}
            </p>
          </article>
        ))}
      </div>

      <div data-reveal className="mt-16">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">How an engagement runs</p>
        <ol className="grid gap-px overflow-hidden rounded-3xl border hairline bg-paper/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <li key={p.step} className="bg-ink p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-accent/50 font-mono text-[11px] text-accent">
                  {i + 1}
                </span>
                <span className="text-[15px] font-medium text-paper">{p.step}</span>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-paper-dim">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
