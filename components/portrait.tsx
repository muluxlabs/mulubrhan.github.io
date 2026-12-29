"use client"

import { useState } from "react"
import Image from "next/image"
import { portrait } from "@/lib/content"
import Ink from "@/components/ink"
import { cn } from "@/lib/utils"

/** A printed photo you can turn over. */
export default function Portrait() {
  const [back, setBack] = useState(false)
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setBack((b) => !b)}
        aria-pressed={back}
        aria-label={back ? "Turn the photo back over" : "Turn the photo over"}
        className="print-wrap block w-full text-left"
      >
        <span className={cn("print-flip", back && "is-back")}>
          <span className="print print-face block" aria-hidden={back}>
            <span className="relative block aspect-[4/5] overflow-hidden bg-canvas-200">
              <Image
                src={portrait.front}
                alt={portrait.frontAlt}
                fill
                priority
                sizes="(max-width: 1024px) 304px, 352px"
                className="object-cover"
              />
            </span>
            <span className="mb-1 mt-3 block text-fg-dim">
              <Ink name="latin" draw delay={700} className="mx-auto w-40" />
            </span>
          </span>

          <span className="print print-face print-back absolute inset-0 flex flex-col overflow-hidden" aria-hidden={!back}>
            {/* Someone put their cup down on it. */}
            <svg aria-hidden viewBox="0 0 200 200" className="absolute -bottom-10 -right-10 w-48 text-[#7a4a24]">
              <g fill="none" stroke="currentColor">
                <circle cx="100" cy="100" r="74" strokeWidth="5" opacity=".13" strokeDasharray="300 12 110 60" />
                <circle cx="101" cy="99" r="70" strokeWidth="1.4" opacity=".28" strokeDasharray="190 30 220 10" />
                <circle cx="99" cy="101" r="77" strokeWidth="1" opacity=".2" strokeDasharray="120 40 260 80" />
              </g>
            </svg>
            <span className="relative flex flex-1 flex-col justify-center px-3 sm:px-4">
              <span className="flex items-center gap-4">
                <span className="relative block w-[42%] shrink-0 -rotate-3 bg-white p-1.5 shadow-md">
                  <span aria-hidden className="absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 rotate-2 bg-[#e9d9a8]/80" />
                  <span className="relative block aspect-[4/5] overflow-hidden">
                    <Image src={portrait.photo} alt={portrait.photoAlt} fill sizes="150px" className="object-cover object-top" />
                  </span>
                  <span className="hand block pt-1.5 text-center text-base text-fg-dim">{portrait.taken}</span>
                </span>
                <span className="min-w-0 flex-1">
                  {/* Remounts on each turn, so the name is written again. */}
                  <Ink key={String(back)} name="geez" draw={back} delay={450} className="w-full text-fg" />
                  <span className="hand mt-4 block text-xl text-fg-dim">
                    <span lang="am" className="geez text-[0.8em]">ሙሉ</span> = full
                  </span>
                  <span className="hand mt-1 block text-xl text-fg-dim">
                    <span lang="am" className="geez text-[0.8em]">ብርሃን</span> = light
                  </span>
                </span>
              </span>
              <span className="mt-5 block">
                {portrait.note.map((line, i) => (
                  <span key={line} className={cn("hand block leading-[1.1]", i === 0 ? "text-[1.6rem] text-fg" : "mt-2 text-[1.35rem] text-fg-dim")}>
                    {line}
                  </span>
                ))}
              </span>
              <span className="hand mt-4 block max-w-[13rem] text-lg leading-tight text-fg-mute">{portrait.frontNote}</span>
            </span>
          </span>
        </span>
      </button>
      <span
        aria-hidden
        className={cn(
          "hand pointer-events-none absolute -bottom-9 right-2 rotate-[-4deg] text-xl text-fg-mute transition-opacity duration-500",
          back && "opacity-0",
        )}
      >
        ↑ turn it over
      </span>
    </div>
  )
}
