"use client"

import type React from "react"
import { useMemo, useRef, useState } from "react"
import { AlertCircle, ArrowUpRight, Check, Copy, Loader2, Send } from "lucide-react"
import { links, profile, services } from "@/lib/content"
import Coffee from "@/components/coffee"
import { cn } from "@/lib/utils"

type Status = "idle" | "sending" | "sent" | "error"

const stages = ["Just an idea", "Prototype", "Live product", "Scaling"] as const

const firstMove: Record<string, string> = {
  mvp: "Start with one workflow your first users can't live without, then put it live before adding anything else.",
  ai: "Map where the manual work actually happens, then automate the highest-volume step with a human checking the output.",
  erp: "Write down how the institution really runs (grading, calendars, approvals) before configuring a single module.",
  gtm: "Pick one country and one buyer persona, then test pricing and positioning with ten real conversations.",
}
const stageNote: Record<(typeof stages)[number], string> = {
  "Just an idea": "At the idea stage, the scope document matters more than the code. That's where I'd spend week one.",
  Prototype: "With a prototype, I'd keep what users already like and rebuild what won't survive real traffic.",
  "Live product": "With a live product, I'd look at the data first: where users drop off is the roadmap.",
  Scaling: "When scaling, I'd review the data model, infra and release process before adding features.",
}

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-[13px] transition-all",
        on ? "border-accent bg-accent/10 text-fg" : "hairline text-fg-mute hover:border-fg/30 hover:text-fg",
      )}
    >
      {children}
    </button>
  )
}

export default function Contact() {
  const [need, setNeed] = useState<string>("")
  const [stage, setStage] = useState<(typeof stages)[number] | "">("")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)
  const msgRef = useRef<HTMLTextAreaElement>(null)

  const svc = services.find((s) => s.id === need)
  const plan = useMemo(() => {
    if (!svc) return null
    return [firstMove[svc.id], stage ? stageNote[stage] : null].filter(Boolean) as string[]
  }, [svc, stage])

  const applyBrief = () => {
    const brief = [
      svc ? `I need: ${svc.title}` : "",
      stage ? `Stage: ${stage}` : "",
    ].filter(Boolean)
    setMessage([...brief, "", "About the project: "].join("\n"))
    requestAnimationFrame(() => {
      const el = msgRef.current
      if (!el) return
      el.scrollIntoView({ behavior: "smooth", block: "center" })
      el.focus()
      el.setSelectionRange(el.value.length, el.value.length)
    })
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!name.trim() || !emailOk || !message.trim()) {
      setError(!emailOk && email ? "That email address doesn't look right." : "Please fill in your name, email and a message.")
      setStatus("error")
      return
    }
    setStatus("sending")
    setError("")
    try {
      const fd = new FormData(e.currentTarget)
      fd.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "")
      fd.append("subject", `Portfolio enquiry from ${name.trim()}${svc ? ` (${svc.title})` : ""}`)
      fd.append("from_name", "Portfolio contact form")
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success) {
        setStatus("sent")
      } else {
        setError(data.message || "Couldn't send right now. Please email me directly.")
        setStatus("error")
      }
    } catch {
      setError("Network problem. Please try again or email me directly.")
      setStatus("error")
    }
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  const input =
    "w-full rounded-xl border hairline bg-card px-4 py-3 text-[15px] text-fg outline-none transition-colors placeholder:text-fg-mute/70 focus:border-accent/60"

  return (
    <section id="contact" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <div data-reveal className="mb-12">
        <p className="hand -rotate-1 text-2xl text-accent">say hello</p>
        <h2 className="mt-2 max-w-3xl font-serif text-[2.5rem] leading-[1] text-fg sm:text-[3.6rem]">
          Tell me what you&apos;re building.{" "}
          <em className="text-accent">I&apos;ll tell you what I&apos;d do first.</em>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
        {/* Brief builder */}
        <div data-reveal className="rounded-2xl border hairline bg-card p-6 sm:p-8">
          <div className="space-y-6">
            <fieldset>
              <legend className="mb-3 text-sm text-fg">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <Chip key={s.id} on={need === s.id} onClick={() => setNeed(need === s.id ? "" : s.id)}>
                    {s.title}
                  </Chip>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-sm text-fg">Where are you now?</legend>
              <div className="flex flex-wrap gap-2">
                {stages.map((s) => (
                  <Chip key={s} on={stage === s} onClick={() => setStage(stage === s ? "" : s)}>
                    {s}
                  </Chip>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-8 rounded-xl border border-dashed border-fg/15 p-5">
            {plan ? (
              <div key={need + stage} className="fade-up">
                <p className="hand text-xl text-accent">where I&apos;d start</p>
                {plan.map((p) => (
                  <p key={p} className="mt-3 text-[15px] leading-relaxed text-fg">
                    {p}
                  </p>
                ))}
                <button
                  type="button"
                  onClick={applyBrief}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-card transition-colors hover:bg-accent"
                >
                  Use this brief <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <p className="text-[14px] leading-relaxed text-fg-mute">
                Pick what you need and I&apos;ll tell you where I&apos;d start.
              </p>
            )}
          </div>
        </div>

        {/* Form */}
        <div data-reveal style={{ "--d": "90ms" } as React.CSSProperties} className="relative rounded-2xl border hairline bg-card p-6 sm:p-8">
          {status === "sent" ? (
            <div className="fade-up flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
              <Coffee />
              <h3 className="mt-6 font-serif text-3xl text-fg">Message received.</h3>
              <p className="mt-3 max-w-sm text-fg-dim">
                Thanks, {name.split(" ")[0] || "there"}. I read every message myself and usually reply within one to two
                working days.
              </p>
              <p className="hand mt-5 max-w-xs -rotate-1 text-2xl leading-tight text-accent">
                That&apos;s abol, the first cup. I&apos;ll bring the second when I reply.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle")
                  setName("")
                  setEmail("")
                  setMessage("")
                }}
                className="mt-8 text-sm text-fg-mute underline-offset-4 hover:text-fg hover:underline"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-fg-dim">Name</span>
                  <input name="name" value={name} onChange={(e) => setName(e.target.value)} className={input} autoComplete="name" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-fg-dim">Email</span>
                  <input
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={input}
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-fg-dim">Message</span>
                <textarea
                  ref={msgRef}
                  name="message"
                  rows={7}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={cn(input, "resize-none bg-canvas/40 leading-relaxed")}
                  placeholder="What are you building, and what's in the way?"
                />
              </label>
              {status === "error" && error && (
                <p className="flex items-center gap-2 rounded-xl border border-red-700/20 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
                  <AlertCircle className="h-4 w-4 shrink-0" /> {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-fg py-3.5 text-[15px] font-medium text-card transition-colors hover:bg-accent disabled:opacity-60"
              >
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Direct lines */}
      <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-fg-dim">
        <button type="button" onClick={copyEmail} className="group inline-flex items-center gap-2 hover:text-fg">
          {profile.email}
          {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-3.5 w-3.5 text-fg-mute group-hover:text-accent" />}
        </button>
        {[
          { label: "LinkedIn", href: links.linkedin },
          { label: "GitHub", href: links.github },
          ...(links.upwork ? [{ label: "Upwork", href: links.upwork }] : []),
        ].map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 hover:text-fg">
            {l.label}
            <ArrowUpRight className="h-3.5 w-3.5 text-fg-mute group-hover:text-accent" />
          </a>
        ))}
        <span className="text-fg-mute sm:ml-auto">Addis Ababa, UTC+3</span>
      </div>
    </section>
  )
}
