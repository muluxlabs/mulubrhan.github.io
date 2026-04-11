"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Mail, Send, CheckCircle2, AlertCircle, X } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

type FormStatus = "idle" | "submitting" | "success" | "error"

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [showLinkedInBadge, setShowLinkedInBadge] = useState(false)

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  // Reinitialize LinkedIn badge when popup opens
  useEffect(() => {
    if (showLinkedInBadge && typeof window !== "undefined") {
      // Small delay to ensure DOM is ready, then trigger LinkedIn's badge render
      const timer = setTimeout(() => {
        const script = document.querySelector('script[src*="platform.linkedin.com/badges"]')
        if (script) {
          // Remove and re-add to trigger reprocessing
          const newScript = document.createElement("script")
          newScript.src = "https://platform.linkedin.com/badges/js/profile.js"
          newScript.async = true
          newScript.defer = true
          document.body.appendChild(newScript)
        }
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [showLinkedInBadge])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".form-input",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: { trigger: formRef.current, start: "top 80%" },
        },
      )

      gsap.fromTo(
        ".social-icon",
        { opacity: 0, scale: 0.5, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: { trigger: socialRef.current, start: "top 80%" },
        },
      )
    })

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (status === "success" && successRef.current) {
      gsap.fromTo(
        successRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" },
      )
      gsap.fromTo(
        ".success-check",
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 0.6, delay: 0.2, ease: "back.out(2)" },
      )
      gsap.fromTo(
        ".success-text",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, delay: 0.5, stagger: 0.1 },
      )
    }
  }, [status])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("All fields are required.")
      setStatus("error")
      return
    }
    if (!emailValid) {
      setErrorMsg("Please enter a valid email address.")
      setStatus("error")
      return
    }

    setStatus("submitting")
    setErrorMsg("")

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ""

      const formData = new FormData()
      formData.append("access_key", accessKey)
      formData.append("subject", `New Portfolio Contact from ${name.trim()}`)
      formData.append("from_name", "MuluxLabs Portfolio")
      formData.append("name", name.trim())
      formData.append("email", email.trim())
      formData.append("message", message.trim())

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setStatus("success")
        gsap.to(".submit-btn", { scale: 1.05, duration: 0.1, yoyo: true, repeat: 1 })
      } else {
        setErrorMsg(data.message || "Failed to send message. Please try again.")
        setStatus("error")
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.")
      setStatus("error")
    }
  }

  const resetForm = () => {
    setName("")
    setEmail("")
    setMessage("")
    setStatus("idle")
    setErrorMsg("")
    setTouched({ name: false, email: false, message: false })
  }

  return (
    <section id="contact" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Get In <span className="text-blue-400">Touch</span>
          </h2>
          <p className="text-slate-400 text-lg text-balance">
            {"Have a project in mind or just want to connect? Drop me a message -- I'd love to hear from you."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div ref={formRef} className="relative">
            {/* Success Overlay */}
            {status === "success" && (
              <div
                ref={successRef}
                className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-slate-900/95 backdrop-blur-md border border-blue-500/30"
              >
                <div className="text-center px-8">
                  <button
                    onClick={resetForm}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                    aria-label="Close success message"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="success-check inline-flex items-center justify-center w-24 h-24 rounded-full bg-emerald-500/15 border-2 border-emerald-400/60 mb-8 shadow-lg shadow-emerald-500/10">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                  </div>

                  <h3 className="success-text text-2xl font-semibold text-white mb-4">
                    Thank You for Reaching Out
                  </h3>
                  <p className="success-text text-slate-300 leading-relaxed mb-2 text-balance">
                    Your message has been received successfully. We will review your requirements and get back to you
                    shortly.
                  </p>
                  <p className="success-text text-slate-500 text-sm mb-4 text-balance">
                    Expect a response within 1-2 working days. We appreciate your trust in MuluxLabs.
                  </p>

                  <div className="success-text flex items-center justify-center gap-2 text-xs text-slate-600 mb-8">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Your message has been delivered to our team</span>
                  </div>

                  <Button
                    onClick={resetForm}
                    className="success-text bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-xl px-8 py-3 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all"
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Error Banner */}
              {status === "error" && errorMsg && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="form-input">
                <label htmlFor="contact-name" className="block text-sm text-slate-400 mb-2">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <Input
                  id="contact-name"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                  required
                  className={`bg-slate-900/50 border-slate-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-slate-500 h-12 ${touched.name && !name.trim() ? "border-red-500/60" : ""}`}
                />
                {touched.name && !name.trim() && (
                  <p className="text-red-400 text-xs mt-1">Name is required.</p>
                )}
              </div>

              <div className="form-input">
                <label htmlFor="contact-email" className="block text-sm text-slate-400 mb-2">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                  required
                  className={`bg-slate-900/50 border-slate-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-slate-500 h-12 ${touched.email && (!email.trim() || !emailValid) ? "border-red-500/60" : ""}`}
                />
                {touched.email && !email.trim() && (
                  <p className="text-red-400 text-xs mt-1">Email is required.</p>
                )}
                {touched.email && email.trim() && !emailValid && (
                  <p className="text-red-400 text-xs mt-1">Please enter a valid email address.</p>
                )}
              </div>

              <div className="form-input">
                <label htmlFor="contact-message" className="block text-sm text-slate-400 mb-2">
                  Message <span className="text-red-400">*</span>
                </label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell me about your project, question, or just say hello..."
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => setTouched((p) => ({ ...p, message: true }))}
                  required
                  className={`bg-slate-900/50 border-slate-700 focus:border-blue-500 focus:ring-blue-500/20 text-white placeholder:text-slate-500 resize-none ${touched.message && !message.trim() ? "border-red-500/60" : ""}`}
                />
                {touched.message && !message.trim() && (
                  <p className="text-red-400 text-xs mt-1">Message is required.</p>
                )}
              </div>

              <div className="form-input">
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  className="submit-btn w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white h-12 rounded-xl font-medium shadow-lg hover:shadow-blue-500/25 transition-all duration-300 disabled:opacity-50"
                >
                  {status === "submitting" ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Sending...
                    </div>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>

          {/* Contact Info & Social */}
          <div className="space-y-8">
            <div className="p-8 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800">
              <h3 className="text-2xl font-semibold mb-6 text-white">{"Let's Connect"}</h3>
              <div className="space-y-5">
                <a
                  href="mailto:legesse.mulubrhan@gmail.com"
                  className="flex items-center text-slate-400 hover:text-blue-400 transition-colors group"
                >
                  <Mail className="w-5 h-5 mr-3 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span>legesse.mulubrhan@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/mulubrhan-legesse/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-slate-400 hover:text-blue-400 transition-colors group"
                >
                  <Linkedin className="w-5 h-5 mr-3 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span>linkedin.com/in/mulubrhan-legesse</span>
                </a>
                <a
                  href="https://github.com/muluxlabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-slate-400 hover:text-blue-400 transition-colors group"
                >
                  <Github className="w-5 h-5 mr-3 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span>github.com/muluxlabs</span>
                </a>
              </div>
            </div>

            {/* Response time card */}
            <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50">
              <p className="text-slate-500 text-sm leading-relaxed">
                <span className="text-slate-300 font-medium">Response Time:</span>{" "}
                I typically respond within 1-2 working days. For urgent inquiries, feel free to reach out directly via
                LinkedIn.
              </p>
            </div>

            {/* Social Links */}
            <div ref={socialRef} className="flex justify-center gap-6">
              {/* GitHub */}
              <a
                href="https://github.com/muluxlabs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-icon p-4 rounded-full bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-slate-300 transition-all duration-300 hover:scale-110 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <Github className="w-6 h-6" />
              </a>

              {/* LinkedIn with Badge Popup */}
              <div className="relative">
                <button
                  onClick={() => setShowLinkedInBadge(!showLinkedInBadge)}
                  aria-label="LinkedIn"
                  className="social-icon p-4 rounded-full bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-blue-400 transition-all duration-300 hover:scale-110 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <Linkedin className="w-6 h-6" />
                </button>

                {/* LinkedIn Badge Popup */}
                {showLinkedInBadge && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 z-50">
                    <div className="relative bg-slate-900 rounded-xl border border-slate-700 p-4 shadow-2xl shadow-blue-500/10">
                      {/* Close button */}
                      <button
                        onClick={() => setShowLinkedInBadge(false)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors border border-slate-600"
                        aria-label="Close"
                      >
                        <X className="w-3 h-3" />
                      </button>

                      {/* LinkedIn Badge */}
                      <div
                        className="badge-base LI-profile-badge"
                        data-locale="en_US"
                        data-size="medium"
                        data-theme="dark"
                        data-type="VERTICAL"
                        data-vanity="mulubrhan-legesse"
                        data-version="v1"
                      >
                        <a
                          className="badge-base__link LI-simple-link"
                          href="https://et.linkedin.com/in/mulubrhan-legesse?trk=profile-badge"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Mulubrhan Legesse
                        </a>
                      </div>

                      {/* Arrow pointer */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-slate-700" />
                    </div>
                  </div>
                )}
              </div>

              {/* Email */}
              <a
                href="mailto:legesse.mulubrhan@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                className="social-icon p-4 rounded-full bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:scale-110 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
