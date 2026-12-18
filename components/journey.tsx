import { ArrowUpRight } from "lucide-react"
import { certifications, toolbox } from "@/lib/content"
import SectionHead from "@/components/section-head"
import JourneyList from "@/components/journey-list"

export default function Journey() {
  return (
    <section id="journey" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHead
        index="04"
        label="Journey"
        title={
          <>
            Engineer first.
            <br />
            <em className="text-accent">Then the other side of the table.</em>
          </>
        }
      >
        I came into sales as a software engineer, worked the first African deployment hands-on, and only then carried
        a quota. Now I&apos;m back to building, with everything that year taught me.
      </SectionHead>

      <JourneyList />

      {/* Toolbox: the lens dims whichever half you're not reading */}
      <div data-reveal className="mt-16 rounded-3xl border hairline bg-ink-900 p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-serif text-3xl text-paper sm:text-4xl">Toolbox</h3>
          <p className="font-mono text-[11px] text-paper-mute">The lens highlights the half that matters to you</p>
        </div>
        <dl className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {toolbox.map((g) => (
            <div key={g.group} className={`tool-${g.side} grid grid-cols-[8.5rem_1fr] gap-4 border-t hairline pt-4 transition-opacity duration-500`}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper-mute">{g.group}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <span key={it} className="rounded-md bg-ink-800 px-2 py-1 text-[12.5px] text-paper-dim">
                    {it}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div data-reveal className="mt-10">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">Certificates (click to verify)</p>
        <div className="flex flex-wrap gap-2">
          {certifications.map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border hairline px-3.5 py-1.5 text-[13px] text-paper-dim transition-colors hover:border-accent/50 hover:text-paper"
            >
              {c.name}
              <ArrowUpRight className="h-3.5 w-3.5 text-paper-mute transition-colors group-hover:text-accent" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
