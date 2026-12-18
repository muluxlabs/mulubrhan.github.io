import type React from "react"

/** Section heading: a hand-written label above a serif title, with an optional short line beside it. */
export default function SectionHead({
  label,
  title,
  children,
}: {
  label: string
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div data-reveal className={`mb-12 grid gap-5 lg:items-end ${children ? "lg:grid-cols-[1fr_1fr]" : ""}`}>
      <div>
        <p className="hand -rotate-1 text-2xl text-accent">{label}</p>
        <h2 className="mt-2 font-serif text-[2.5rem] leading-[1] text-fg sm:text-[3.4rem]">{title}</h2>
      </div>
      {children && <div className="max-w-md text-[16px] leading-relaxed text-fg-dim lg:justify-self-end">{children}</div>}
    </div>
  )
}
