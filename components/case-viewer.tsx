"use client"

import { useState } from "react"
import { ArrowUpRight, Github } from "lucide-react"
import { caseStudies, type CaseStudy } from "@/lib/content"
import { L } from "@/components/lens-text"
import { cn } from "@/lib/utils"

/** Small generative cover per case, so no stock imagery is needed. */
function Cover({ c }: { c: CaseStudy }) {
  const stroke = `hsl(${c.hue} 70% 65%)`
  const faint = `hsl(${c.hue} 40% 40% / .35)`
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id={`g-${c.id}`} cx="80%" cy="10%" r="90%">
          <stop offset="0" stopColor={`hsl(${c.hue} 60% 30% / .55)`} />
          <stop offset="1" stopColor="transparent" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#g-${c.id})`} />
      {c.id === "alga-alle" && (
        // Routes between verified places
        <g fill="none" strokeWidth="1.4">
          {[
            [40, 170, 140, 90, 230, 130],
            [230, 130, 300, 60, 360, 90],
            [140, 90, 180, 40, 300, 60],
            [60, 60, 120, 140, 230, 130],
          ].map((p, k) => (
            <path
              key={k}
              d={`M${p[0]} ${p[1]} Q${p[2]} ${p[3]} ${p[4]} ${p[5]}`}
              stroke={k === 0 ? stroke : faint}
              strokeDasharray="4 5"
            />
          ))}
          {[[40, 170], [140, 90], [230, 130], [300, 60], [360, 90], [60, 60]].map(([x, y], k) => (
            <g key={k}>
              <circle cx={x} cy={y} r="5" fill={k < 3 ? stroke : faint} />
              {k === 2 && <circle cx={x} cy={y} r="5" fill={stroke} className="pulse-ring" />}
            </g>
          ))}
        </g>
      )}
      {c.id === "yichalal" && (
        // Documents flowing through an agent
        <g fill="none" strokeWidth="1.2">
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={40 + k * 10} y={60 + k * 12} width="60" height="78" rx="4" stroke={k === 3 ? stroke : faint} fill="#0c0d0b" />
          ))}
          <circle cx="210" cy="110" r="34" stroke={stroke} />
          <circle cx="210" cy="110" r="12" fill={stroke} opacity=".9" />
          {[60, 110, 160].map((y, k) => (
            <g key={k}>
              <path d={`M244 110 C 290 110, 290 ${y}, 330 ${y}`} stroke={k === 1 ? stroke : faint} />
              <rect x="330" y={y - 10} width="36" height="20" rx="4" stroke={k === 1 ? stroke : faint} />
            </g>
          ))}
          <path d="M140 110 H176" stroke={stroke} strokeDasharray="3 4" />
        </g>
      )}
      {c.id === "unirp" && (
        // Pipeline growing across markets
        <g>
          {[18, 30, 44, 52, 70, 88, 104, 126, 150].map((h, k) => (
            <rect key={k} x={44 + k * 36} y={190 - h} width="20" height={h} rx="3" fill={k > 5 ? stroke : faint} />
          ))}
          <path d="M44 150 C 140 140, 220 100, 368 36" fill="none" stroke={stroke} strokeWidth="1.4" strokeDasharray="4 5" />
          <circle cx="368" cy="36" r="5" fill={stroke} />
        </g>
      )}
      {c.id === "gep" && (
        // Pathways outward
        <g fill="none" strokeWidth="1.3">
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M60 180 C 140 180, ${180 + k * 20} ${150 - k * 25}, ${340 - k * 10} ${40 + k * 30}`} stroke={k === 2 ? stroke : faint} />
          ))}
          <circle cx="60" cy="180" r="7" fill={stroke} />
        </g>
      )}
    </svg>
  )
}

export default function CaseViewer() {
  const [active, setActive] = useState(0)
  const c = caseStudies[active]

  return (
    <div data-reveal className="grid gap-6 lg:grid-cols-[19rem_1fr] lg:gap-10">
      {/* Case list */}
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:flex-col lg:gap-0 lg:overflow-visible" role="tablist" aria-label="Case studies">
        {caseStudies.map((cs, k) => (
          <button
            key={cs.id}
            type="button"
            role="tab"
            aria-selected={k === active}
            aria-controls="case-panel"
            onClick={() => setActive(k)}
            onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(k)}
            className={cn(
              "group relative shrink-0 rounded-xl border px-4 py-3 text-left transition-all duration-300 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-5",
              k === active ? "border-paper/20 bg-ink-850 lg:bg-transparent" : "hairline",
            )}
          >
            <span className="flex items-baseline gap-3">
              <span className={cn("font-mono text-[11px] transition-colors", k === active ? "text-accent" : "text-paper-mute")}>
                0{k + 1}
              </span>
              <span
                className={cn(
                  "font-serif text-xl transition-all duration-300 lg:text-[1.75rem]",
                  k === active ? "text-paper lg:translate-x-1" : "text-paper-mute group-hover:text-paper-dim",
                )}
              >
                {cs.name}
              </span>
            </span>
            <span className="mt-1 hidden pl-8 text-[12px] text-paper-mute lg:block">{cs.role}</span>
            <span
              className={cn(
                "absolute left-0 top-0 hidden h-px bg-accent transition-all duration-500 lg:block",
                k === active ? "w-full" : "w-0",
              )}
            />
          </button>
        ))}
      </div>

      {/* Case panel */}
      <article
        id="case-panel"
        key={c.id}
        role="tabpanel"
        className="fade-up overflow-hidden rounded-3xl border hairline bg-ink-900"
      >
        <div className="relative h-44 border-b hairline sm:h-56">
          <Cover c={c} />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-1.5 sm:left-7">
            {c.tags.map((t) => (
              <span key={t} className="rounded-full border hairline bg-ink/70 px-2.5 py-1 font-mono text-[10px] text-paper-dim backdrop-blur">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-serif text-3xl text-paper sm:text-4xl">{c.name}</h3>
            <span className="font-mono text-[11px] text-paper-mute">{c.period}</span>
          </div>
          <p className="mt-2 text-[15px] text-paper-dim">{c.tagline}</p>
          <p className="mt-1 text-[13px] text-paper-mute">{c.role}</p>

          <div className="mt-7">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
              <L builder="How it was built" business="What it changed" />
            </p>
            <L
              as="ul"
              className="space-y-3"
              builder={c.builder.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-paper/90">
                  <span className="mt-[10px] h-px w-4 shrink-0 bg-accent" />
                  {b}
                </li>
              ))}
              business={c.business.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-paper/90">
                  <span className="mt-[10px] h-px w-4 shrink-0 bg-accent" />
                  {b}
                </li>
              ))}
            />
          </div>

          {(c.live || c.code) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {c.live && (
                <a
                  href={c.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-accent"
                >
                  Visit live <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {c.code && (
                <a
                  href={c.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-sm text-paper transition-colors hover:border-paper/40"
                >
                  <Github className="h-4 w-4" /> Code
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </div>
  )
}
