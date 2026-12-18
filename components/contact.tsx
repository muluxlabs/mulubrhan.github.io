"use client"

import type React from "react"
import { useMemo, useRef, useState } from "react"
import { AlertCircle, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Loader2, Send } from "lucide-react"
import { gallery, links, profile, services } from "@/lib/content"
import { cn } from "@/lib/utils"

type Status = "idle" | "sending" | "sent" | "error"

const stages = ["Just an idea", "Prototype", "Live product", "Scaling"] as const
const timelines = ["Under a month", "1–3 months", "Ongoing"] as const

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
        on ? "border-accent bg-accent/15 text-paper" : "hairline text-paper-mute hover:border-paper/30 hover:text-paper",
      )}
    >
      {children}
    </button>
  )
}

export default function Contact() {
  const [need, setNeed] = useState<string>("")
  const [stage, setStage] = useState<(typeof stages)[number] | "">("")
  const [timeline, setTimeline] = useState<(typeof timelines)[number] | "">("")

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
      timeline ? `Timeline: ${timeline}` : "",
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
    "w-full rounded-xl border hairline bg-ink-850 px-4 py-3 text-[15px] text-paper outline-none transition-colors placeholder:text-paper-mute/70 focus:border-accent/60"

  return (
    <section id="contact" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
      <div data-reveal className="mb-14">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
          <span className="text-accent">{gallery.length ? "07" : "06"}</span>
          <span className="h-px w-8 bg-paper/20" />
          Contact
        </p>
        <h2 className="mt-4 max-w-4xl font-serif text-[2.8rem] leading-[1] text-paper sm:text-7xl">
          Tell me what you&apos;re building.{" "}
          <em className="text-accent">I&apos;ll tell you what I&apos;d do first.</em>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
        {/* Brief builder */}
        <div data-reveal className="rounded-3xl border hairline bg-ink-900 p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">30-second brief</p>
          <div className="mt-6 space-y-6">
            <fieldset>
              <legend className="mb-3 text-sm text-paper">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <Chip key={s.id} on={need === s.id} onClick={() => setNeed(need === s.id ? "" : s.id)}>
                    {s.title}
                  </Chip>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-sm text-paper">Where are you now?</legend>
              <div className="flex flex-wrap gap-2">
                {stages.map((s) => (
                  <Chip key={s} on={stage === s} onClick={() => setStage(stage === s ? "" : s)}>
                    {s}
                  </Chip>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-sm text-paper">Timeline</legend>
              <div className="flex flex-wrap gap-2">
                {timelines.map((s) => (
                  <Chip key={s} on={timeline === s} onClick={() => setTimeline(timeline === s ? "" : s)}>
                    {s}
                  </Chip>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-8 min-h-[9rem] rounded-2xl border border-dashed border-paper/15 p-5">
            {plan ? (
              <div key={need + stage} className="fade-up">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">Where I&apos;d start</p>
                {plan.map((p) => (
                  <p key={p} className="mt-3 text-[15px] leading-relaxed text-paper">
                    {p}
                  </p>
                ))}
                <button
                  type="button"
                  onClick={applyBrief}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-accent"
                >
                  Use this brief <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <p className="text-[14px] leading-relaxed text-paper-mute">
                Pick what you need and I&apos;ll show you how I&apos;d approach it. Then send it as your message, already
                filled in.
              </p>
            )}
          </div>
        </div>

        {/* Form */}
        <div data-reveal style={{ "--d": "90ms" } as React.CSSProperties} className="relative rounded-3xl border hairline bg-ink-900 p-6 sm:p-8">
          {status === "sent" ? (
            <div className="fade-up flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/15 text-accent">
                <Check className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-serif text-3xl text-paper">Message received.</h3>
              <p className="mt-3 max-w-sm text-paper-dim">
                Thanks, {name.split(" ")[0] || "there"}. I read every message myself and usually reply within one to two
                working days.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle")
                  setName("")
                  setEmail("")
                  setMessage("")
                }}
                className="mt-8 text-sm text-paper-mute underline-offset-4 hover:text-paper hover:underline"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-paper-dim">Name</span>
                  <input name="name" value={name} onChange={(e) => setName(e.target.value)} className={input} autoComplete="name" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-paper-dim">Email</span>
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
                <span className="mb-2 block text-sm text-paper-dim">Message</span>
                <textarea
                  ref={msgRef}
                  name="message"
                  rows={7}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={cn(input, "resize-none leading-relaxed")}
                  placeholder="What are you building, and what's in the way?"
                />
              </label>
              {status === "error" && error && (
                <p className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">
                  <AlertCircle className="h-4 w-4 shrink-0" /> {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-paper py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-accent disabled:opacity-60"
              >
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Direct lines */}
      <div data-reveal className="mt-6 grid gap-px overflow-hidden rounded-3xl border hairline bg-paper/[0.07] sm:grid-cols-2 lg:grid-cols-4">
        <button type="button" onClick={copyEmail} className="group flex items-center justify-between gap-3 bg-ink p-5 text-left transition-colors hover:bg-ink-900">
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper-mute">Email</span>
            <span className="mt-1 block break-all text-sm text-paper">{profile.email}</span>
          </span>
          {copied ? <Check className="h-4 w-4 shrink-0 text-accent" /> : <Copy className="h-4 w-4 shrink-0 text-paper-mute group-hover:text-accent" />}
        </button>
        {[
          { label: "LinkedIn", value: "in/mulubrhan-legesse", href: links.linkedin, icon: Linkedin },
          { label: "GitHub", value: "muluxlabs", href: links.github, icon: Github },
          ...(links.upwork ? [{ label: "Upwork", value: "Hire me on Upwork", href: links.upwork, icon: ArrowUpRight }] : []),
        ].map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 bg-ink p-5 transition-colors hover:bg-ink-900"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper-mute">{l.label}</span>
              <span className="mt-1 block text-sm text-paper">{l.value}</span>
            </span>
            <l.icon className="h-4 w-4 text-paper-mute group-hover:text-accent" />
          </a>
        ))}
        {(links.cvBuilder || links.cvBusiness) && (
          <div className="flex flex-col justify-center gap-1 bg-ink p-5">
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper-mute">Download CV</span>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {links.cvBuilder && (
                <a href={links.cvBuilder} download className="inline-flex items-center gap-1 text-paper hover:text-accent">
                  <Download className="h-3.5 w-3.5" /> Engineering
                </a>
              )}
              {links.cvBusiness && (
                <a href={links.cvBusiness} download className="inline-flex items-center gap-1 text-paper hover:text-accent">
                  <Download className="h-3.5 w-3.5" /> Business
                </a>
              )}
            </div>
          </div>
        )}
      </div>
      <p className="mt-4 text-center text-[13px] text-paper-mute">
        Based in Addis Ababa (UTC+3): working hours overlap with Europe, the Gulf and India.
      </p>
    </section>
  )
}
