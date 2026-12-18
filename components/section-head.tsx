import type React from "react"

export default function SectionHead({
  index,
  label,
  title,
  children,
}: {
  index: string
  label: string
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div data-reveal className="mb-14 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
      <div>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-paper/20" />
          {label}
        </p>
        <h2 className="mt-4 font-serif text-[2.6rem] leading-[1] text-paper sm:text-6xl">{title}</h2>
      </div>
      {children && <div className="max-w-xl text-[16px] leading-relaxed text-paper-dim lg:justify-self-end">{children}</div>}
    </div>
  )
}
