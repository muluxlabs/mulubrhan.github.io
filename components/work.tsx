import type React from "react"
import Image from "next/image"
import { Github } from "lucide-react"
import { builds } from "@/lib/content"
import SectionHead from "@/components/section-head"
import CaseViewer from "@/components/case-viewer"

export default function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHead
        index="02"
        label="Selected work"
        title={
          <>
            Things I&apos;ve built,
            <br />
            <em className="text-accent">and why they matter.</em>
          </>
        }
      >
        Every case has two readings. Flip the lens at the top to switch between how it was built and what it changed
        for the business.
      </SectionHead>

      <CaseViewer />

      <div data-reveal className="mt-24 flex items-end justify-between gap-6">
        <h3 className="font-serif text-3xl text-paper sm:text-4xl">Smaller builds & experiments</h3>
        <a
          href="https://github.com/muluxlabs"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 font-mono text-xs text-paper-mute transition-colors hover:text-accent sm:flex"
        >
          <Github className="h-4 w-4" /> github.com/muluxlabs
        </a>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {builds.map((b, i) => (
          <a
            key={b.name}
            href={b.code}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
            className="spotlight group flex flex-col overflow-hidden rounded-2xl border hairline bg-ink-900 transition-colors hover:border-paper/20"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-ink-800">
              <Image
                src={b.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover opacity-80 grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h4 className="flex items-center justify-between text-[15px] font-medium text-paper">
                {b.name}
                <Github className="h-4 w-4 text-paper-mute transition-colors group-hover:text-accent" />
              </h4>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-paper-mute">{b.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {b.tags.map((t) => (
                  <span key={t} className="rounded-full border hairline px-2 py-0.5 font-mono text-[10px] text-paper-dim">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
