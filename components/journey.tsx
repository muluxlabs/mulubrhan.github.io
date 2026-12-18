import { certifications, journey, tools } from "@/lib/content"
import SectionHead from "@/components/section-head"
import { L } from "@/components/lens-text"

export default function Journey() {
  return (
    <section id="journey" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        label="the road so far"
        title={
          <>
            Engineer first.
            <br />
            <em className="text-accent">Then the other side of the table.</em>
          </>
        }
      />

      <ol data-reveal className="border-t hairline">
        {journey.map((j) => (
          <li key={j.title} className="grid gap-1 border-b hairline py-6 md:grid-cols-[9rem_1fr] md:gap-10">
            <p className="flex items-center gap-2 self-start pt-2 text-[13px] text-fg-mute">
              {j.current && <span className="inline-block h-2 w-2 rounded-full bg-accent" />}
              {j.when}
            </p>
            <div>
              <h3 className="font-serif text-[1.6rem] leading-tight text-fg">{j.title}</h3>
              <p className="mt-1 text-[14px] text-fg-mute">{j.org}</p>
              <div className="mt-2 max-w-2xl text-[15px] leading-relaxed text-fg-dim">
                {j.lensed ? <L as="p" builder={j.lensed.builder} business={j.lensed.business} /> : <p>{j.line}</p>}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div data-reveal className="mt-10 grid gap-4 text-[14px] text-fg-dim md:grid-cols-[9rem_1fr] md:gap-10">
        <p className="hand text-xl text-fg-mute">tools</p>
        <p>{tools.join(" · ")}</p>
        <p className="hand text-xl text-fg-mute">certificates</p>
        <p>
          {certifications.map((c, i) => (
            <span key={c.name}>
              {i > 0 && " · "}
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline decoration-fg/20 underline-offset-4 hover:text-accent hover:decoration-accent">
                {c.name}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
