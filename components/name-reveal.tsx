"use client"

import { useState } from "react"
import { profile } from "@/lib/content"
import Ink from "@/components/ink"
import { cn } from "@/lib/utils"

/** The name, and what it means. Hover, focus or tap. */
export default function NameReveal() {
  const [on, setOn] = useState(false)
  return (
    <button
      type="button"
      aria-label={`${profile.shortName}, written ${profile.geez}. It means ${profile.meaning}.`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOn(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOn(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && setOn((v) => !v)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOn(true)}
      onBlur={() => setOn(false)}
      className="relative inline-grid cursor-help"
    >
      <span className={cn("col-start-1 row-start-1 transition-all duration-500", on && "-translate-y-1 opacity-0 blur-[3px]")}>
        {profile.shortName}
      </span>
      <span
        aria-hidden
        className={cn(
          "col-start-1 row-start-1 self-center transition-opacity duration-300",
          !on && "opacity-0",
        )}
      >
        <Ink key={String(on)} name="geez" draw={on} pen={1.5} className="w-[3.9em]" />
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute bottom-full left-2 whitespace-nowrap text-xl text-fg-mute transition-all delay-150 duration-500",
          !on && "translate-y-1 opacity-0",
        )}
      >
        it means “{profile.meaning}”
      </span>
    </button>
  )
}
