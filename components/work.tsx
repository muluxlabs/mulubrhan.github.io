import { ArrowUpRight } from "lucide-react"
import { builds, links } from "@/lib/content"
import SectionHead from "@/components/section-head"
import CaseViewer from "@/components/case-viewer"

export default function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        label="selected work"
        title={
          <>
            Things I&apos;ve built,
            <br />
            <em className="text-accent">and why they matter.</em>
          </>
        }
      >
        Each one reads two ways. The switch at the top decides which.
      </SectionHead>

      <CaseViewer />

      <div data-reveal className="mt-20 grid gap-6 md:grid-cols-[14rem_1fr]">
        <p className="hand -rotate-1 text-2xl text-fg-mute">and some smaller ones</p>
        <ul className="border-t hairline">
          {builds.map((b) => (
            <li key={b.name} className="border-b hairline">
              <a
                href={b.code}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
              >
                <span className="text-[16px] text-fg group-hover:text-accent">{b.name}</span>
                <span className="flex items-baseline gap-3 text-right text-[13px] text-fg-mute">
                  <span className="hidden sm:inline">{b.note}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 self-center transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </span>
              </a>
            </li>
          ))}
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-block pt-4 text-[13px] text-fg-mute hover:text-accent">
              More on GitHub →
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
