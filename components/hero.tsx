import type React from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { hero, profile } from "@/lib/content"
import { L } from "@/components/lens-text"
import { LensSwitch } from "@/components/lens"
import { LocalClock, Stats } from "@/components/hero-client"

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 sm:pt-36">
      <div className="relative mx-auto grid max-w-page items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.45fr_1fr] lg:gap-20">
        <div className="flex flex-col">
          <p data-reveal className="hand -rotate-2 text-[2rem] text-accent sm:text-[2.3rem]">
            hi, I&apos;m {profile.shortName}
          </p>

          <h1
            data-reveal
            style={{ "--d": "80ms" } as React.CSSProperties}
            className="mt-4 font-serif text-[3rem] leading-[0.98] tracking-[-0.01em] text-fg sm:text-7xl lg:text-[5.2rem]"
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

          <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="mt-7 max-w-lg text-[17px] leading-relaxed text-fg-dim">
            <L as="p" builder={hero.intro.builder} business={hero.intro.business} />
          </div>

          <div data-reveal style={{ "--d": "160ms" } as React.CSSProperties} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5">
            <div className="relative">
              <LensSwitch />
              <span aria-hidden className="hand pointer-events-none absolute -top-7 left-[62%] hidden rotate-[-6deg] whitespace-nowrap text-xl text-fg-mute sm:block">
                flip it ↓
              </span>
            </div>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-card transition-colors hover:bg-accent"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Portrait as a printed photo */}
        <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="mx-auto w-full max-w-[19rem] lg:max-w-[22rem]">
        <figure className="print">
          <div className="relative aspect-[4/5] overflow-hidden bg-canvas-200">
            <Image
              src="/images/profile.jpg"
              alt="Mulubrhan Legesse"
              fill
              priority
              sizes="(max-width: 1024px) 304px, 352px"
              className="object-cover object-[50%_12%]"
            />
          </div>
          <figcaption className="hand mt-3 text-center text-[1.75rem] text-fg-dim">~ Mulubrhan</figcaption>
        </figure>
        </div>
      </div>

      <div className="relative mx-auto mt-20 max-w-page px-5 sm:px-8">
        <p data-reveal className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t hairline pt-6 text-[14px] text-fg-dim">
          <span className="flex items-baseline gap-3">
            <span className="inline-block h-2 w-2 shrink-0 -translate-y-px rounded-full bg-accent" />
            {hero.now}
          </span>
          <span className="text-fg-mute sm:ml-auto">
            <LocalClock />
          </span>
        </p>
        <Stats />
      </div>
    </section>
  )
}
