import type React from "react"
import Image from "next/image"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { hero, now, profile } from "@/lib/content"
import { L } from "@/components/lens-text"
import { LensSwitch } from "@/components/lens"
import { LocalClock, Stats } from "@/components/hero-client"

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Ambient accent glow follows the lens colour */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full opacity-[0.13] blur-[120px]"
        style={{ background: "var(--accent)" }}
      />
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <div className="relative mx-auto grid max-w-page gap-12 px-5 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="flex flex-col">
          <div data-reveal className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">
            <span className="inline-flex items-center gap-2 rounded-full border hairline bg-ink-850/70 px-3 py-1 normal-case tracking-normal text-paper-dim">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.status}
            </span>
            <LocalClock />
          </div>

          <p data-reveal style={{ "--d": "60ms" } as React.CSSProperties} className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <L builder={hero.kicker.builder} business={hero.kicker.business} />
          </p>

          <h1
            data-reveal
            style={{ "--d": "120ms" } as React.CSSProperties}
            className="mt-4 font-serif text-[3.1rem] leading-[0.95] tracking-[-0.01em] text-paper sm:text-7xl lg:text-[5.6rem]"
          >
            <L
              as="span"
              className="block"
              builder={
                <>
                  {hero.headline.builder[0]}
                  <br />
                  <em className="text-accent">{hero.headline.builder[1]}</em>
                </>
              }
              business={
                <>
                  {hero.headline.business[0]}
                  <br />
                  <em className="text-accent">{hero.headline.business[1]}</em>
                </>
              }
            />
          </h1>

          <div data-reveal style={{ "--d": "200ms" } as React.CSSProperties} className="mt-8 max-w-xl space-y-4 text-[17px] leading-relaxed text-paper-dim">
            <L as="p" builder={hero.intro.builder} business={hero.intro.business} />
            <p className="text-paper">{hero.closer}</p>
          </div>

          <div data-reveal style={{ "--d": "280ms" } as React.CSSProperties} className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-mute">
                Read this page as <span className="text-paper-dim">(try it)</span>
              </span>
              <LensSwitch />
            </div>
            <div className="flex gap-3 sm:ml-auto lg:ml-6">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-accent"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border hairline px-5 py-3 text-sm text-paper transition-colors hover:border-paper/40"
              >
                See the work
              </a>
            </div>
          </div>
        </div>

        {/* Portrait + "now" card */}
        <div data-reveal style={{ "--d": "160ms" } as React.CSSProperties} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border hairline bg-ink-800">
            <Image
              src="/images/profile.jpg"
              alt="Mulubrhan Legesse"
              fill
              priority
              sizes="(max-width: 1024px) 384px, 440px"
              className="object-cover object-[50%_12%] transition-transform duration-[1.5s] ease-out hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-mute">Right now</p>
              <ul className="mt-3 space-y-2.5">
                {now.map((n) => (
                  <li key={n.label} className="flex gap-3 text-[13px] leading-snug">
                    <span className="mt-[7px] h-1 w-3 shrink-0 rounded-full bg-accent" />
                    <span>
                      <span className="text-paper-mute">{n.label} · </span>
                      <span className="text-paper">{n.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="absolute -left-4 top-8 hidden rotate-[-4deg] rounded-xl border hairline bg-ink-850/90 px-3 py-2 font-mono text-[11px] text-paper-dim shadow-xl backdrop-blur sm:block">
            <span className="text-accent">●</span> engineer → seller → founder
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-20 max-w-page px-5 sm:px-8">
        <Stats />
        <a
          href="#edge"
          className="mx-auto mt-14 flex w-fit flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-paper-mute transition-colors hover:text-paper"
        >
          Scroll
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
