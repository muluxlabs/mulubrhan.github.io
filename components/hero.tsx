"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Button } from "@/components/ui/button"
import { Code, ArrowDown } from "lucide-react"

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const orbsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2.2 })

    tl.fromTo(
      headlineRef.current,
      { opacity: 0, y: 50, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power2.out" },
    )

    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6",
    )

    tl.fromTo(
      ctaRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.4",
    )

    // Animate orbs
    if (orbsRef.current) {
      gsap.to(orbsRef.current.querySelectorAll(".hero-orb"), {
        y: -30,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.8 },
      })
    }

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* Lightweight CSS animated background instead of Spline */}
      <div ref={orbsRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hero-orb absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="hero-orb absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="hero-orb absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="hero-orb absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-teal-500/8 blur-3xl" />
      </div>

      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(2,6,23,0.6)_70%)]" />

      {/* Centered Content */}
      <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto">
        <h1 ref={headlineRef} className="text-5xl md:text-7xl font-light leading-tight">
          {"Hi, I'm"}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Mulubrhan</span>
          <br />
          <span className="text-slate-100">Software Engineer</span>
        </h1>

        <p ref={subtitleRef} className="text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Ethiopian-born, India-educated innovator specializing in AI, SaaS, ERP Implementation, and Full-Stack Web
          Development.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
            onClick={() => {
              window.open("https://www.linkedin.com/in/mulubrhan-legesse/", "_blank")
            }}
          >
            Connect with Me
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:border-white/30 px-8 py-4 rounded-full text-lg font-medium shadow-lg transition-all duration-300 hover:scale-105"
            onClick={() => {
              const element = document.getElementById("projects")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
          >
            <Code className="w-5 h-5 mr-2" />
            Projects
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="pt-8 animate-bounce">
          <ArrowDown className="w-5 h-5 text-slate-400 mx-auto" />
        </div>
      </div>
    </section>
  )
}
